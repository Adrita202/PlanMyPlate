const { GoogleGenerativeAI } = require('@google/generative-ai');
const Groq = require('groq-sdk');
const axios = require('axios');
const mealTemplates = require('../data/mealTemplates');
const CsvNutritionService = require('./csvNutritionService');
const NutritionValidationService = require('./nutritionValidationService');
const NutritionServiceManager = require('./nutritionServiceManager'); // PHASE 4B: Unified nutrition services
const Option2AIService = require('./option2AIService');

/**
 * TEMPLATE-BASED AI SERVICE
 * 
 * This service implements a "Lightweight Template-Based AI" approach:
 * 1. We have pre-defined meal templates in data/mealTemplates.js
 * 2. AI is used for lightweight selection and customization (not full generation)
 * 3. This reduces API token usage and ensures logical meal combinations
 * 4. Spoonacular API provides real-time nutrition data
 * 
 * FLOW:
 * User Request → Filter Templates → AI Selection → Nutrition Enhancement → Response
 */
class TemplateAIService {
  constructor() {
    console.log('🤖 Initializing Template-Based AI Service...');
    
    // Initialize AI clients for template selection
    try {
      if (process.env.GEMINI_API_KEY) {
        this.gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        console.log('✅ Gemini AI client initialized');
      } else {
        console.log('⚠️  Gemini API key not found');
      }
      
      if (process.env.GROQ_API_KEY) {
        this.groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        console.log('✅ Groq AI client initialized');
      } else {
        console.log('⚠️  Groq API key not found');
      }
    } catch (error) {
      console.error('❌ Error initializing AI clients:', error.message);
    }
    
    // PHASE 4B: Unified nutrition service is now the source of truth
    console.log('✅ Unified Nutrition Service enabled (USDA + Indian + CSV)');
    
    // PHASE 4B: Initialize unified nutrition service manager
    this.nutritionServiceManager = new NutritionServiceManager();
    
    // Initialize CSV Nutrition Service as fallback (legacy compatibility)
    this.csvNutritionService = new CsvNutritionService();
    
    // Initialize nutrition validation service (CRITICAL SAFETY LAYER)
    this.nutritionValidator = new NutritionValidationService();
    
    // Initialize Option 2 AI Service for modern healthy meals
    this.option2AIService = new Option2AIService();
    
    this.currentService = 'gemini';
    console.log('🎯 Default AI service set to:', this.currentService);
  }

  /**
   * STEP 1: FILTER AVAILABLE TEMPLATES
   * 
   * This method filters pre-defined meal templates based on user preferences:
   * - Region (Maharashtra, Chennai, Punjab, West Bengal)
   * - Budget constraints
   * - Health goals (maintain, lose, gain)
   * - Dietary preferences (vegetarian, non-vegetarian)
   * 
   * This reduces the template pool before AI selection, making prompts lighter
   */
  getAvailableTemplates(userProfile, mealType) {
    // Get region from user profile and normalize it
    // FIX: Handle both string and object location formats
    let region;
    if (typeof userProfile.location === 'string') {
      region = userProfile.location.toLowerCase();
    } else if (userProfile.location && typeof userProfile.location === 'object') {
      region = userProfile.location.state?.toLowerCase() || userProfile.location.toLowerCase();
    } else {
      region = 'maharashtra'; // Default fallback
    }
    
    // Map region to standard state name
    const stateMapping = {
      'tamil nadu': 'tamil_nadu',
      'west bengal': 'west_bengal',
      'andhra pradesh': 'andhra_pradesh',
      'uttar pradesh': 'uttar_pradesh',
      'madhya pradesh': 'madhya_pradesh'
    };
    region = stateMapping[region] || region;
    const budget = userProfile.budget?.daily || userProfile.budget || 200;
    const healthGoal = userProfile.healthGoal?.toLowerCase() || 'maintain';
    const dietType = userProfile.dietType?.toLowerCase() || 'vegetarian';
    const favorites = userProfile.favoriteIngredients || [];
    const dislikes = userProfile.dislikedIngredients || [];
    
    // Get templates for the region and meal type from our pre-defined database
    const regionTemplates = mealTemplates[region]?.[mealType] || mealTemplates['maharashtra'][mealType];
    
    if (!regionTemplates) {
      console.log(`⚠️  No templates found for ${region} ${mealType}, using fallback`);
      return this.getFallbackTemplates(mealType);
    }
    
    console.log(`🔍 Starting with ${regionTemplates.length} templates for ${region} ${mealType}`);
    
    // Filter templates based on user preferences (reduces AI prompt size)
    const filteredTemplates = regionTemplates.filter(template => {
      // Budget filter: Only show meals within 40% of daily budget
      const maxBudget = budget * 0.4;
      if (template.option1.totalPrice > maxBudget) {
        return false;
      }
      
      // Health goal filter: Match user's health objective
      if (!template.healthGoals.includes(healthGoal)) {
        return false;
      }
      
      // SIMPLIFIED DIETARY PREFERENCE FILTERING
      if (dietType === 'vegetarian' && template.dietaryTags.includes('non_vegetarian')) {
        return false; // Vegetarians shouldn't get non-veg meals
      }
      // For non-vegetarian users, include both veg and non-veg options
      // For 'both' diet type, include everything
      
      // Check for disliked ingredients in both options
      const hasDislikedIngredients = (meal) => {
        const mealText = `${meal.name} ${meal.description}`.toLowerCase();
        return dislikes.some(dislike => mealText.includes(dislike.toLowerCase()));
      };
      
      if (hasDislikedIngredients(template.option1)) {
        console.log(`🚫 Filtered out template due to disliked ingredients: ${template.name}`);
        return false;
      }
      
      return true;
    });
    
    console.log(`📋 Found ${filteredTemplates.length} suitable templates for ${mealType}`);
    console.log(`❤️  User favorites: ${favorites.join(', ') || 'None'}`);
    console.log(`❌ User dislikes: ${dislikes.join(', ') || 'None'}`);
    console.log(`🥩 Diet preference: ${dietType} (including non-veg: ${dietType === 'both' || dietType === 'non_vegetarian'})`);
    return filteredTemplates;
  }

  /**
   * FALLBACK TEMPLATE SYSTEM
   * If user's region doesn't have templates, use templates from other regions
   * This ensures the system always has options to present to AI
   */
  getFallbackTemplates(mealType) {
    const fallbackRegions = ['maharashtra', 'chennai', 'punjab', 'west_bengal'];
    
    for (const region of fallbackRegions) {
      const templates = mealTemplates[region]?.[mealType];
      if (templates && templates.length > 0) {
        console.log(`🔄 Using fallback templates from ${region}`);
        return templates;
      }
    }
    
    return [];
  }

  /**
   * MAIN MEAL PLAN GENERATION ORCHESTRATOR
   * 
   * This method coordinates the entire process:
   * 1. Generates meals for each meal type (breakfast, lunch, dinner, snacks)
   * 2. Each meal type goes through the AI selection process
   * 3. Returns a complete daily meal plan
   */
  async generateMealPlan(userProfile) {
    console.log('\n🍽️ ========== TEMPLATE-BASED MEAL PLAN GENERATION ==========');
    console.log('👤 User Profile:', {
      name: userProfile.name,
      age: userProfile.age,
      location: userProfile.location,
      healthGoal: userProfile.healthGoal,
      dietType: userProfile.dietType,
      budget: userProfile.budget?.daily || userProfile.budget
    });
    
    // Reset favorite usage count for new meal plan
    this.favoriteUsageCount = {};
    
    const mealTypes = ['breakfast', 'lunch', 'dinner', 'snacks'];
    const completeMealPlan = {};
    
    // Generate each meal type using AI + templates
    for (const mealType of mealTypes) {
      console.log(`🍴 Generating ${mealType}...`);
      // Add mealType to userProfile for this iteration
      const profileWithMealType = { ...userProfile, currentMealType: mealType };
      completeMealPlan[mealType] = await this.generateMealForType(profileWithMealType, mealType);
    }
    
    console.log('🍽️ ========== TEMPLATE-BASED MEAL PLAN GENERATED ==========\n');
    return completeMealPlan;
  }

  /**
   * STEP 2: AI TEMPLATE SELECTION FOR SPECIFIC MEAL TYPE
   * 
   * This is where AI comes into play - but only for selection, not generation:
   * 1. Get filtered templates for this meal type
   * 2. Build a lightweight prompt with template options
   * 3. Ask AI to select 2 templates (basic + premium)
   * 4. Apply customizations based on user preferences
   * 5. Enhance with real-time nutrition data
   * 
   * NOW GENERATES BOTH:
   * - Option 1 (Traditional/Regional) - basic
   * - Option 2 (Modern Healthy) - premium
   */
  async generateMealForType(userProfile, mealType) {
    // Add mealType to userProfile for both services
    const profileWithMealType = { ...userProfile, currentMealType: mealType };
    
    // Get available templates for Option 1 (traditional/regional)
    const availableTemplates = this.getAvailableTemplates(profileWithMealType, mealType);
    
    // Generate Option 1 (basic) meal
    let basicMeal;
    try {
      if (availableTemplates.length > 0) {
        // Build prompt for Option 1 selection
        const prompt = this.buildTemplateSelectionPrompt(profileWithMealType, availableTemplates, mealType);
        const aiResult = await this.callAIWithFallback(prompt);
        
        if (aiResult.success) {
          console.log(`✅ ${mealType} Option 1 template selected via AI`);
          const option1Result = await this.processAISelection(aiResult.data, availableTemplates, profileWithMealType);
          basicMeal = option1Result.basic;
        } else {
          throw new Error('AI selection failed for Option 1');
        }
      } else {
        console.log(`⚠️  No Option 1 templates available for ${mealType}, using fallback`);
        basicMeal = this.getRandomMeal(mealType).basic;
      }
    } catch (error) {
      console.log(`⚠️  ${mealType} Option 1 using fallback: ${error.message}`);
      basicMeal = this.getRandomMeal(mealType).basic;
    }
    
    // Enhance Option 1 with nutrition data
    const enhancedBasic = await this.enhanceMealWithNutrition(basicMeal);
    
    // Generate Option 2 (premium) meal using dedicated service
    let enhancedPremium;
    try {
      console.log(`🌟 Generating Option 2 (modern healthy) meal for ${mealType}...`);
      const option2Result = await this.option2AIService.generateOption2Meal(mealType, profileWithMealType);
      enhancedPremium = option2Result.premium;
      
      if (!enhancedPremium) {
        throw new Error('Option 2 service returned no meal');
      }
      
      console.log(`✅ Generated Option 2 meal: ${enhancedPremium.name}`);
    } catch (error) {
      console.log(`⚠️ Option 2 service failed: ${error.message}`);
      // Use Option 2 fallback meal
      const fallback = await this.option2AIService.getOption2FallbackMeal(mealType, profileWithMealType);
      enhancedPremium = fallback.premium;
    }
    
    return {
      basic: enhancedBasic,
      premium: enhancedPremium,
      generatedBy: 'hybrid_ai'
    };
  }

  /**
   * STEP 3: BUILD LIGHTWEIGHT AI PROMPT
   * 
   * This is the key to our "Lightweight Template-Based AI" approach:
   * Instead of asking AI to generate meals from scratch, we:
   * 1. Present a list of pre-defined template options
   * 2. Ask AI to select the best template and provide customization
   * 3. Request simple customizations
   * 
   * This uses much fewer tokens and ensures logical combinations
   */
  buildTemplateSelectionPrompt(userProfile, templates, mealType) {
    const budget = userProfile.budget?.daily || userProfile.budget || 200;
    const favorites = userProfile.favoriteIngredients?.join(', ') || 'None';
    const dislikes = userProfile.dislikedIngredients?.join(', ') || 'None';
    const targetCalories = this.calculateTargetCalories(userProfile);
    const mealCalories = this.getMealCalorieTarget(mealType, targetCalories);

    const templateSummary = templates.slice(0, 6).map((template, index) => {
      return `${index + 1}. ${template.option1.name} (₹${template.option1.totalPrice}, ${template.option1.totalCalories || 'N/A'} cal)`;
    }).join('\n');

    const prompt = `You are an expert specializing in the traditional cuisine of ${userProfile.location?.state}, India. Your task is to act as a local food guide and nutritionist. You will select the single most authentic and suitable local meal from the list below and provide a brief customization based on the user's profile.

**USER PROFILE:**
- Name: ${userProfile.name}
- Age: ${userProfile.age}
- Location: ${userProfile.location?.state}
- Daily Budget: ₹${budget}
- Health Goal: ${userProfile.healthGoal}
- Diet Type: ${userProfile.dietType} (This is a non-negotiable rule)
- Favorites: ${favorites}
- Dislikes: ${dislikes}

**AVAILABLE LOCAL MEALS:**
${templateSummary}

**CORE TASK & DECISION RULES (Follow in this exact order):**
1.  **Analyze** the User Profile and the list of Available Local Meals.
2.  **Apply Rules:**
    a. **Dietary Compliance is CRITICAL:** First, eliminate any option that violates the user's \`Diet Type\` (For 'Vegetarian', this means NO meat, fish, or eggs) or contains \`Dislikes\`.
    b. **Prioritize Regional Authenticity:** From the remaining options, identify the meals that are most authentic and culturally relevant to the user's \`Location\` (${userProfile.location?.state}). Your primary role is to suggest a genuine local dish.
    c. **Select Best Fit for Goal:** Among the authentic local options, choose the ONE that is the best starting point for the user's \`Health Goal\`.
3.  **Customize Briefly:** Write a single, concise sentence to customize your chosen meal. The customization must support the \`Health Goal\` and, if possible and compatible, incorporate a \`Favorite\` ingredient. See examples for style.

**CUSTOMIZATION GUIDELINES:**
- For **GAIN** weight: Boost protein (paneer, dal), add healthy fats (ghee, nuts, seeds), increase calorie density (richer gravy, starchy vegetables), add a nutritious side dish, or increase portion size.
- For **LOSE** weight: Add fiber and vegetables, reduce oil/ghee, suggest baking instead of frying, or keep portions moderate.

**CUSTOMIZATION EXAMPLES:**
1. For GAIN weight:
   - **Boost Protein:** Suggest adding protein sources like paneer, legumes (dal, chickpeas), seeds, or eggs (if diet allows).
   - **Incorporate Healthy Fats:** Suggest adding ghee, nuts (if not disliked), seeds, or coconut.
   - **Increase Calorie Density:** Suggest using full-fat dairy (if not disliked), adding starchy vegetables like potatoes, or serving with a richer gravy.
   - **Add a Nutritious Side Dish:** Suggest a relevant, calorie-dense side like a small bowl of dal, a piece of fruit, or a serving of raita.
   - **Increase Portion Size:** Suggest a larger portion of the main carbohydrate (rice, roti).
   - Top with a spoonful of mixed seeds (sunflower, pumpkin) and a dollop of ghee for healthy fats ONLY IF THE MEAL IS COMPATIBLE."

4.  **Be Creative and Varied:** Do NOT suggest the same type of customization for every meal. Use a diverse range of strategies from the rules above to meet the user's goal. If you just suggested adding a protein, try suggesting a healthy fat or a side dish for the next meal.
**RESPONSE FORMAT (JSON only):**
Your entire response must be a valid JSON object. Do not include any other text or explanations.
{
  "basicTemplate": <the number of the template you chose>,
  "customizations": {
    "basic": "<your brief, one-sentence customization here>"
  }
}`;

    return prompt;
  }

  /**
   * STEP 4: AI SERVICE CALL WITH FALLBACK
   * 
   * We try multiple AI services in sequence:
   * 1. Primary: Gemini AI (Google)
   * 2. Secondary: Groq AI
   * 3. Fallback: Smart random selection
   * 
   * This ensures reliability even if one AI service is down
   */
  async callAIWithFallback(prompt) {
    console.log('🤖 Starting AI template selection...');
    
    // Try primary service (Gemini)
    if (this.currentService === 'gemini' && this.gemini) {
      try {
        console.log('🟢 Trying Gemini AI...');
        const result = await this.callGemini(prompt);
        console.log('✅ Gemini AI successful');
        return { success: true, data: result, service: 'gemini' };
      } catch (error) {
        console.error('❌ Gemini AI failed:', error.message);
        this.currentService = 'groq';
      }
    }
    
    // Try secondary service (Groq)
    if (this.currentService === 'groq' && this.groq) {
      try {
        console.log('🟡 Trying Groq AI...');
        const result = await this.callGroq(prompt);
        console.log('✅ Groq AI successful');
        return { success: true, data: result, service: 'groq' };
      } catch (error) {
        console.error('❌ Groq AI failed:', error.message);
        this.currentService = 'gemini';
      }
    }
    
    console.log('❌ All AI services failed');
    return { success: false, error: 'All AI services unavailable' };
  }

  /**
   * GEMINI AI CALL
   * Uses Google's Gemini Flash model for template selection
   */
  async callGemini(prompt) {
    try {
      const model = this.gemini.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      
      return this.parseJSONResponse(responseText);
    } catch (error) {
      throw error;
    }
  }

  /**
   * GROQ AI CALL
   * Uses Groq's Llama model for template selection
   */
  async callGroq(prompt) {
    try {
      const completion = await this.groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama3-8b-8192',
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 500
      });
      
      const responseText = completion.choices[0].message.content;
      return this.parseJSONResponse(responseText);
    } catch (error) {
      throw error;
    }
  }

  /**
   * ROBUST JSON PARSING
   * 
   * AI responses sometimes come wrapped in Markdown or with extra text.
   * This method cleans the response before parsing JSON.
   * 
   * Example issues we handle:
   * - ```json { ... } ```
   * - "Here's the selection: { ... }"
   * - Extra text before/after JSON
   */
  parseJSONResponse(responseText) {
    try {
      return JSON.parse(responseText);
    } catch (error) {
      // Clean response and try again
      let cleanedResponse = responseText.trim();
      cleanedResponse = cleanedResponse.replace(/^```(?:json)?\s*/i, '');
      cleanedResponse = cleanedResponse.replace(/\s*```\s*$/i, '');
      
      const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanedResponse = jsonMatch[0];
      }
      
      return JSON.parse(cleanedResponse);
    }
  }

  /**
   * STEP 5: PROCESS AI SELECTION
   * 
   * After AI selects templates, we:
   * 1. Retrieve the selected templates from our database
   * 2. Apply simple customizations based on AI suggestions
   * 3. Enhance with real-time nutrition data from Spoonacular
   */
  async processAISelection(aiData, templates, userProfile) {
    console.log('🔍 Processing AI selection:', aiData);
    console.log('📋 Available templates:', templates.length);
    
    // Handle null/undefined AI responses gracefully
    const templateIndex = (aiData.basicTemplate || 1) - 1;
    const selectedTemplate = templates[templateIndex] || templates[0];
    
    console.log('✅ Selected template:', selectedTemplate?.name);
    
    if (!selectedTemplate || !selectedTemplate.option1) {
      console.log('⚠️  Invalid template selection, using fallback');
      return this.getRandomMeal('breakfast');
    }
    
    // Apply customizations and personalization for Option 1 meal
    let meal = this.applyCustomizations(selectedTemplate.option1, aiData.customizations?.basic, userProfile);
    meal = this.applyAutomaticPersonalization(meal, userProfile);
    
    // Enhance with nutrition data
    const enhancedMeal = await this.enhanceMealWithNutrition(meal);
    
    return {
      basic: enhancedMeal,
      generatedBy: 'ai',
      aiCustomizations: aiData.customizations
    };
  }

  /**
   * SIMPLE CUSTOMIZATION SYSTEM
   * 
   * AI suggests customizations like "Add spinach" or "Use apple instead of banana"
   * This method applies these simple text modifications to the meal descriptions
   * CRITICAL: Respects diet type restrictions and validates customizations
   */
  applyCustomizations(meal, customization, userProfile) {
    if (!customization) return meal;
    
    console.log(`🔧 Applying customization: ${customization}`);
    
    // CRITICAL SAFETY CHECK: Prevent full meal plans from being displayed
    if (typeof customization !== 'string') {
      console.log('⚠️  Invalid customization, using default');
      customization = "Add seasonal vegetables for better nutrition";
    }
    
    // Check if customization is too long or contains meal plan indicators
    const customText = customization.toLowerCase();
    const isTooLong = customization.length > 200;
    const containsMealPlanIndicators = customText.includes('meal plan') || 
                                      customText.includes('breakfast') || 
                                      customText.includes('lunch') || 
                                      customText.includes('dinner') ||
                                      customText.includes('dish 1') ||
                                      customText.includes('dish 2') ||
                                      customText.includes('ingredients:') ||
                                      customText.includes('instructions:') ||
                                      customText.includes('recipe:');
    
    if (isTooLong || containsMealPlanIndicators) {
      console.log('🚫 Customization appears to be a full meal plan, using safe fallback');
      customization = "Add seasonal vegetables and adjust portion size based on health goals";
    }
    
    // Enhanced customization logic
    let customizedMeal = { ...meal };
    const favorites = userProfile.favoriteIngredients || [];
    const dislikes = userProfile.dislikedIngredients || [];
    const dietType = userProfile.dietType?.toLowerCase() || 'vegetarian';
    
    // Protein additions for weight gain - RESPECT DIET TYPE
    if (customization.toLowerCase().includes('chicken') && userProfile.healthGoal === 'gain') {
      // CRITICAL: Only add chicken if diet allows
      if (dietType !== 'vegetarian') {
        customizedMeal.description += ' + Chicken pieces';
        customizedMeal.totalCalories += 150;
        customizedMeal.totalPrice += 25;
        console.log('✅ Added chicken for weight gain');
      } else {
        console.log('🚫 Skipping chicken (vegetarian diet)');
      }
    }
    
    if (customization.toLowerCase().includes('paneer') && dietType === 'vegetarian') {
      customizedMeal.description += ' + Paneer cubes';
      customizedMeal.totalCalories += 120;
      customizedMeal.totalPrice += 20;
      console.log('✅ Added paneer for vegetarian protein');
    }
    
    // Add favorite ingredients automatically - RESPECT DIET TYPE
    favorites.forEach(favorite => {
      const favoriteLower = favorite.toLowerCase();
      if (customization.toLowerCase().includes(favoriteLower) && !customizedMeal.description.toLowerCase().includes(favoriteLower)) {
        // CRITICAL: Check diet compatibility before adding
        if (dietType === 'vegetarian' && this.isNonVegetarianIngredient(favoriteLower)) {
          console.log(`🚫 Skipping ${favorite} (non-vegetarian item for vegetarian diet)`);
          return;
        }
        
        customizedMeal.description += ` + ${favorite}`;
        customizedMeal.totalCalories += 30; // Estimate calories for added ingredient
        customizedMeal.totalPrice += 8; // Estimate price for added ingredient
        console.log(`✅ Added ${favorite} (user favorite)`);
      }
    });
    
    // Substitute disliked ingredients
    dislikes.forEach(dislike => {
      const dislikeLower = dislike.toLowerCase();
      if (customizedMeal.description.toLowerCase().includes(dislikeLower)) {
        // Find a suitable replacement
        const replacement = this.getIngredientReplacement(dislikeLower);
        if (replacement) {
          customizedMeal.description = customizedMeal.description.replace(
            new RegExp(dislikeLower, 'gi'), 
            replacement
          );
          console.log(`✅ Substituted ${dislike} with ${replacement}`);
        }
      }
    });
    
    // Brown rice substitution
    if (customization.toLowerCase().includes('brown rice') && customizedMeal.description.includes('rice')) {
      customizedMeal.description = customizedMeal.description.replace('Rice', 'Brown Rice');
      customizedMeal.totalCalories += 30;
      customizedMeal.totalPrice += 8;
      console.log('✅ Upgraded to brown rice');
    }
    
    // Store the validated customization
    customizedMeal.customizations = customization;
    
    return customizedMeal;
  }

  /**
   * INGREDIENT REPLACEMENT SYSTEM
   * 
   * Provides suitable replacements for disliked ingredients
   * This ensures meals are personalized to user preferences
   */
  getIngredientReplacement(dislikedIngredient) {
    const replacements = {
      // Fruits
      'banana': 'apple sauce or mashed sweet potato',
      'apple': 'pear or banana',
  
      // Dairy & Fats (including Dairy-Free)
      'milk': 'almond milk, soy milk, or oat milk',
      'dairy': 'plant-based alternatives (e.g., coconut, soy, oat)',
      'butter': 'olive oil, coconut oil, or mashed avocado',
      'ghee': 'coconut oil or olive oil',
      'cheese': 'nutritional yeast (for flavor) or dairy-free cheese',
      'yogurt': 'coconut yogurt or soy yogurt',
      'heavy cream': 'coconut cream or cashew cream',
      'sour cream': 'Greek yogurt or cashew sour cream',
      'mayonnaise': 'mashed avocado or Greek yogurt',
      'oil': 'olive oil, coconut oil, or apple sauce (in baking)',
  
      // Proteins (including Vegan/Vegetarian)
      'egg': 'tofu, flax egg (for baking), or mashed banana (for baking)',
      'chicken': 'paneer, tofu, or chickpeas',
      'fish': 'tofu or hearts of palm',
      'meat': 'paneer, lentils, or mushrooms',
      'beef': 'mushrooms (especially portobello) or lentils',
      'pork': 'jackfruit or tempeh',
      'shrimp': 'hearts of palm',
      'paneer': 'tofu or halloumi',
  
      // Vegetables & Aromatics
      'onion': 'shallots, leeks, or asafoetida (hing)',
      'garlic': 'garlic powder, chives, or asafoetida (hing)',
      'tomato': 'bell pepper, tamarind paste, or sun-dried tomatoes',
      'potato': 'sweet potato, cauliflower, or yuca root',
      'bell pepper': 'zucchini, celery, or mild chilies',
      'mushrooms': 'eggplant or zucchini',
      'cilantro': 'parsley or mint',
      'spinach': 'kale or Swiss chard',
      'broccoli': 'cauliflower',
  
      // Grains, Flours & Gluten-Free
      'rice': 'quinoa, cauliflower rice, or couscous',
      'bread': 'whole wheat bread, sourdough, or gluten-free bread',
      'pasta': 'zucchini noodles, spaghetti squash, or gluten-free pasta',
      'all-purpose flour': 'gluten-free flour blend, almond flour, or oat flour',
      'wheat flour': 'chickpea flour (besan) or a gluten-free blend',
  
      // Sweeteners, Spices & Condiments
      'sugar': 'honey, maple syrup, or stevia',
      'honey': 'maple syrup or agave nectar', // For vegan alternative
      'salt': 'herbs, spices, or a squeeze of lemon/lime juice',
      'soy sauce': 'tamari (gluten-free) or coconut aminos (soy/gluten-free)',
      'vinegar': 'lemon juice or lime juice'
    };
  
    // Return the replacement or a default message
    return replacements[dislikedIngredient.toLowerCase()] || `No specific replacement found for ${dislikedIngredient}.`;
  }


  /**
   * AUTOMATIC PERSONALIZATION
   * 
   * Automatically applies user preferences even if AI doesn't suggest them
   * This ensures favorites are always considered and dislikes are always avoided
   * CRITICAL: Diet type restrictions ALWAYS override favorites
   */
  applyAutomaticPersonalization(meal, userProfile) {
    const favorites = userProfile.favoriteIngredients || [];
    const dislikes = userProfile.dislikedIngredients || [];
    const dietType = userProfile.dietType?.toLowerCase() || 'vegetarian';
    
    let personalizedMeal = { ...meal };
    
    // CRITICAL FIX: Check diet compatibility before adding favorites
    favorites.forEach(favorite => {
      const favoriteLower = favorite.toLowerCase();
      if (!personalizedMeal.description.toLowerCase().includes(favoriteLower)) {
        // DIET COMPATIBILITY CHECK: Never add non-vegetarian items to vegetarian diet
        if (dietType === 'vegetarian' && this.isNonVegetarianIngredient(favoriteLower)) {
          console.log(`🚫 Skipping ${favorite} (non-vegetarian item for vegetarian diet)`);
          return;
        }
        
        // Only add if it makes sense for the meal type AND not already added too many times
        if (this.isIngredientAppropriateForMeal(favoriteLower, personalizedMeal.name, dietType) && 
            this.shouldAddFavoriteIngredient(favoriteLower, userProfile)) {
          personalizedMeal.description += ` + ${favorite}`;
          personalizedMeal.totalCalories += 30;
          personalizedMeal.totalPrice += 8;
          console.log(`🎯 Auto-added ${favorite} (user favorite)`);
        }
      }
    });
    
    // Remove or replace disliked ingredients
    dislikes.forEach(dislike => {
      const dislikeLower = dislike.toLowerCase();
      if (personalizedMeal.description.toLowerCase().includes(dislikeLower)) {
        const replacement = this.getIngredientReplacement(dislikeLower);
        if (replacement) {
          personalizedMeal.description = personalizedMeal.description.replace(
            new RegExp(dislikeLower, 'gi'), 
            replacement
          );
          console.log(`🎯 Auto-substituted ${dislike} with ${replacement}`);
        }
      }
    });
    
    return personalizedMeal;
  }

  /**
   * CHECK IF INGREDIENT IS APPROPRIATE FOR MEAL
   * 
   * Ensures we don't add inappropriate ingredients to meals
   * CRITICAL: Respects diet type restrictions
   */
  isIngredientAppropriateForMeal(ingredient, mealName, dietType) {
    const mealLower = mealName.toLowerCase();
    const ingredientLower = ingredient.toLowerCase();
    
    // CRITICAL: Check diet compatibility first
    if (dietType === 'vegetarian' && this.isNonVegetarianIngredient(ingredientLower)) {
      return false;
    }
    
    // Breakfast ingredients
    if (mealLower.includes('breakfast') || mealLower.includes('poha') || mealLower.includes('idli') || mealLower.includes('paratha')) {
      return ['banana', 'apple', 'milk', 'honey', 'nuts', 'oats', 'bread', 'egg'].includes(ingredientLower);
    }
    
    // Lunch/Dinner ingredients - RESPECT DIET TYPE
    if (mealLower.includes('lunch') || mealLower.includes('dinner') || mealLower.includes('rice') || mealLower.includes('roti') || mealLower.includes('dal')) {
      const lunchDinnerIngredients = ['paneer', 'vegetables', 'onion', 'tomato', 'potato', 'spinach'];
      
      // Add non-vegetarian options only if diet allows
      if (dietType !== 'vegetarian') {
        lunchDinnerIngredients.push('chicken');
      }
      
      return lunchDinnerIngredients.includes(ingredientLower);
    }
    
    // Snack ingredients
    if (mealLower.includes('snack') || mealLower.includes('tea') || mealLower.includes('biscuit')) {
      return ['nuts', 'fruits', 'tea', 'coffee'].includes(ingredientLower);
    }
    
    return true; // Default to allowing if unsure
  }

  /**
   * CHECK IF INGREDIENT IS NON-VEGETARIAN
   * 
   * Critical function to prevent adding non-vegetarian items to vegetarian diets
   */
  isNonVegetarianIngredient(ingredient) {
    const nonVegIngredients = [
      'chicken', 'beef', 'pork', 'lamb', 'mutton', 'fish', 'shrimp', 'prawn', 
      'crab', 'lobster', 'meat', 'bacon', 'sausage', 'ham', 'turkey', 'duck',
      'goat', 'venison', 'rabbit', 'quail', 'pigeon', 'seafood', 'shellfish'
    ];
    return nonVegIngredients.includes(ingredient.toLowerCase());
  }

  /**
   * SMART FAVORITE INGREDIENT MANAGEMENT
   * 
   * Prevents over-adding favorite ingredients to maintain variety
   * Tracks how many times each favorite has been added in this session
   */
  shouldAddFavoriteIngredient(favorite, userProfile) {
    // Initialize session tracking if not exists
    if (!this.favoriteUsageCount) {
      this.favoriteUsageCount = {};
    }
    
    const favoriteLower = favorite.toLowerCase();
    const currentCount = this.favoriteUsageCount[favoriteLower] || 0;
    
    // Limit favorites to max 2 times per meal plan to maintain variety
    if (currentCount >= 2) {
      console.log(`🚫 Skipping ${favorite} (already used ${currentCount} times)`);
      return false;
    }
    
    // Increment usage count
    this.favoriteUsageCount[favoriteLower] = currentCount + 1;
    return true;
  }

  /**
   * SMART RANDOM SELECTION (FALLBACK)
   * 
   * If AI fails, we use smart random selection from available templates
   * This ensures the system always works, even without AI
   */
  getSmartRandomMeal(templates, userProfile) {
    if (templates.length === 0) {
      return this.getRandomMeal('breakfast');
    }
    
    // Simple random selection with basic filtering
    const randomIndex = Math.floor(Math.random() * Math.min(templates.length, 3));
    const selectedTemplate = templates[randomIndex];
    
    // FIX: Since option2 was removed from mealTemplates.js, use option1 for both basic and premium
    // The premium will be enhanced with Option2AIService separately
    return {
      basic: selectedTemplate.option1,
      premium: selectedTemplate.option1 // Use same template but will be enhanced differently
    };
  }

  /**
   * HARDCODED FALLBACK MEALS
   * 
   * Final fallback if no templates are available
   * These are simple, generic meals that work for any situation
   */
  getRandomMeal(mealType) {
    const fallbackMeals = {
      breakfast: {
        basic: {
          name: 'Simple Breakfast',
          description: '2 slices bread + 1 boiled egg + 1 cup milk',
          items: [
            { item: 'Bread', portion: '2 slices', calories: 160, price: 10 },
            { item: 'Boiled Egg', portion: '1 piece', calories: 70, price: 8 },
            { item: 'Milk', portion: '1 cup', calories: 120, price: 12 }
          ],
          totalCalories: 350,
          totalPrice: 30,
          recipe: '1. Boil egg for 8 minutes. 2. Toast bread slices. 3. Serve with warm milk.',
          nutrition: { protein: 18, carbs: 45, fat: 12, fiber: 3 }
        },
        premium: {
          name: 'Healthy Breakfast',
          description: '1 bowl oats + 1 banana + 5 almonds + 1 cup milk',
          items: [
            { item: 'Oats', portion: '1 bowl', calories: 150, price: 20 },
            { item: 'Banana', portion: '1 medium', calories: 105, price: 8 },
            { item: 'Almonds', portion: '5 pieces', calories: 40, price: 15 },
            { item: 'Milk', portion: '1 cup', calories: 120, price: 12 }
          ],
          totalCalories: 415,
          totalPrice: 55,
          recipe: '1. Cook oats with milk. 2. Add sliced banana and chopped almonds. 3. Serve warm.',
          nutrition: { protein: 16, carbs: 70, fat: 14, fiber: 12 }
        }
      },
      lunch: {
        basic: {
          name: 'Rice Dal Combo',
          description: '1 bowl Rice + 1 bowl Dal + Mixed vegetable curry + Pickle',
          totalCalories: 485,
          totalPrice: 65,
          recipe: '1. Cook rice until fluffy. 2. Prepare dal with spices. 3. Make mixed vegetable curry. 4. Serve with pickle.',
          nutrition: { protein: 18, carbs: 85, fat: 8, fiber: 12 }
        },
        premium: {
          name: 'Quinoa Bowl',
          description: '1 bowl Quinoa + Mixed vegetables + Paneer + Olive oil + Lemon',
          totalCalories: 605,
          totalPrice: 107,
          recipe: '1. Cook quinoa until fluffy. 2. Sauté vegetables in olive oil. 3. Add paneer and cook. 4. Mix with quinoa and squeeze lemon.',
          nutrition: { protein: 25, carbs: 75, fat: 20, fiber: 15 }
        }
      },
      dinner: {
        basic: {
          name: 'Roti Dal Combo',
          description: '2 Chapatis + 1 bowl Dal + Vegetable curry',
          totalCalories: 430,
          totalPrice: 55,
          recipe: '1. Make whole wheat chapatis. 2. Prepare dal with spices. 3. Cook vegetable curry. 4. Serve hot.',
          nutrition: { protein: 16, carbs: 70, fat: 10, fiber: 14 }
        },
        premium: {
          name: 'Brown Rice Bowl',
          description: '1 bowl Brown rice + Grilled vegetables + Tofu + Herbs',
          totalCalories: 425,
          totalPrice: 95,
          recipe: '1. Cook brown rice until tender. 2. Grill vegetables with minimal oil. 3. Pan-fry tofu until golden. 4. Mix together and garnish with herbs.',
          nutrition: { protein: 20, carbs: 75, fat: 12, fiber: 18 }
        }
      },
      snacks: {
        basic: {
          name: 'Tea Biscuits',
          description: '1 cup Masala Chai + 2-3 Biscuits',
          totalCalories: 120,
          totalPrice: 25,
          recipe: '1. Brew masala chai with ginger and cardamom. 2. Serve with biscuits.',
          nutrition: { protein: 3, carbs: 20, fat: 5, fiber: 1 }
        },
        premium: {
          name: 'Healthy Snack Bowl',
          description: '1 cup Green tea + Mixed nuts + 1 apple',
          totalCalories: 255,
          totalPrice: 48,
          recipe: '1. Brew green tea with hot water. 2. Mix almonds, walnuts, and cashews. 3. Serve with fresh apple slices.',
          nutrition: { protein: 8, carbs: 25, fat: 18, fiber: 6 }
        }
      }
    };
    
    return fallbackMeals[mealType] || fallbackMeals.breakfast;
  }

  /**
   * STEP 6: UNIFIED NUTRITION ENHANCEMENT
   * 
   * Uses the NutritionServiceManager for layered nutrition fetching:
   * USDA → Indian Food Matcher → CSV
   */
  async fetchNutritionData(ingredientName, amount = 100, unit = 'g') {
    try {
      console.log(`🔍 Fetching nutrition (Unified): ${ingredientName} (${amount}${unit})`);
      const data = await this.nutritionServiceManager.getNutritionData(ingredientName, amount, unit);
      if (data) {
        return {
          protein: Math.round(data.protein || 0),
          carbs: Math.round(data.carbs || 0),
          fat: Math.round(data.fat || 0),
          fiber: Math.round(data.fiber || 0),
          calories: Math.round(data.calories || 0)
        };
      }
      
      // Fallbacks if unified service returns null
      const csvNutrition = this.csvNutritionService.getNutritionData(ingredientName, amount, unit);
      if (csvNutrition) return csvNutrition;
      return this.getFallbackNutrition(ingredientName);
    } catch (error) {
      console.log(`⚠️  Unified nutrition fetch failed for ${ingredientName}: ${error.message}`);
      const csvNutrition = this.csvNutritionService.getNutritionData(ingredientName, amount, unit);
      if (csvNutrition) return csvNutrition;
      return this.getFallbackNutrition(ingredientName);
    }
  }

  /**
   * FALLBACK NUTRITION DATA
   * 
   * If Spoonacular fails, we use pre-defined nutrition data for common ingredients
   * This ensures the system always provides nutrition information
   */
  getFallbackNutrition(ingredientName) {
    const fallbackData = {
      'rice': { protein: 7, carbs: 28, fat: 0, fiber: 1, calories: 130 },
      'dal': { protein: 9, carbs: 20, fat: 1, fiber: 8, calories: 120 },
      'roti': { protein: 3, carbs: 15, fat: 1, fiber: 2, calories: 80 },
      'chapati': { protein: 3, carbs: 15, fat: 1, fiber: 2, calories: 80 },
      'bread': { protein: 3, carbs: 15, fat: 1, fiber: 1, calories: 80 },
      'egg': { protein: 6, carbs: 1, fat: 5, fiber: 0, calories: 70 },
      'milk': { protein: 8, carbs: 12, fat: 5, fiber: 0, calories: 120 },
      'banana': { protein: 1, carbs: 27, fat: 0, fiber: 3, calories: 105 },
      'apple': { protein: 0, carbs: 25, fat: 0, fiber: 4, calories: 95 },
      'oats': { protein: 6, carbs: 27, fat: 3, fiber: 4, calories: 150 },
      'paneer': { protein: 18, carbs: 2, fat: 20, fiber: 0, calories: 265 },
      'tofu': { protein: 8, carbs: 2, fat: 5, fiber: 1, calories: 76 },
      'vegetables': { protein: 2, carbs: 8, fat: 0, fiber: 3, calories: 40 },
      'potato': { protein: 2, carbs: 17, fat: 0, fiber: 2, calories: 77 },
      'onion': { protein: 1, carbs: 9, fat: 0, fiber: 2, calories: 40 },
      'tomato': { protein: 1, carbs: 4, fat: 0, fiber: 1, calories: 20 },
      'cucumber': { protein: 1, carbs: 4, fat: 0, fiber: 1, calories: 16 },
      'carrot': { protein: 1, carbs: 6, fat: 0, fiber: 2, calories: 25 },
      'spinach': { protein: 3, carbs: 4, fat: 0, fiber: 2, calories: 23 },
      'almonds': { protein: 6, carbs: 6, fat: 14, fiber: 3, calories: 160 },
      'walnuts': { protein: 4, carbs: 4, fat: 18, fiber: 2, calories: 185 },
      'honey': { protein: 0, carbs: 17, fat: 0, fiber: 0, calories: 64 },
      'oil': { protein: 0, carbs: 0, fat: 14, fiber: 0, calories: 120 },
      'ghee': { protein: 0, carbs: 0, fat: 14, fiber: 0, calories: 120 },
      'butter': { protein: 0, carbs: 0, fat: 12, fiber: 0, calories: 100 },
      'sugar': { protein: 0, carbs: 13, fat: 0, fiber: 0, calories: 50 },
      'salt': { protein: 0, carbs: 0, fat: 0, fiber: 0, calories: 0 },
      'spices': { protein: 0, carbs: 1, fat: 0, fiber: 0, calories: 5 }
    };

    // Try to find exact match or partial match
    const ingredient = ingredientName.toLowerCase();
    for (const [key, nutrition] of Object.entries(fallbackData)) {
      if (ingredient.includes(key) || key.includes(ingredient)) {
        return nutrition;
      }
    }

    // Default nutrition for unknown ingredients
    return { protein: 2, carbs: 10, fat: 1, fiber: 2, calories: 50 };
  }

  /**
   * MAIN NUTRITION ENHANCEMENT METHOD
   * 
   * This method processes each meal and enhances it with real-time nutrition data:
   * 1. For each item in the meal, fetch nutrition from Spoonacular
   * 2. Scale nutrition based on portion description (e.g., "1 bowl" = 1.0x, "2 pieces" = 2.0x)
   * 3. Sum up all ingredients to get total meal nutrition
   * 4. Update the meal with accurate nutrition data
   */
  async enhanceMealWithNutrition(meal) {
    if (!meal || !meal.items || !meal.name) {
      console.log('⚠️  Invalid meal object provided for nutrition enhancement:', meal);
      return meal || { name: 'Unknown Meal', items: [], totalCalories: 0, totalPrice: 0 };
    }
    
    try {
      console.log(`🍽️  Enhancing nutrition data for: ${meal.name}`);
      
      let totalNutrition = { protein: 0, carbs: 0, fat: 0, fiber: 0, calories: 0 };
      
      // Process each item in the meal
      for (const item of meal.items) {
        const nutrition = await this.fetchNutritionData(item.item, 100, 'g');
        
        // Scale nutrition based on portion (simple scaling)
        const scaleFactor = this.estimatePortionScale(item.portion);
        const scaledNutrition = {
          protein: Math.round(nutrition.protein * scaleFactor),
          carbs: Math.round(nutrition.carbs * scaleFactor),
          fat: Math.round(nutrition.fat * scaleFactor),
          fiber: Math.round(nutrition.fiber * scaleFactor),
          calories: Math.round(nutrition.calories * scaleFactor)
        };
        
        // Add to total
        totalNutrition.protein += scaledNutrition.protein;
        totalNutrition.carbs += scaledNutrition.carbs;
        totalNutrition.fat += scaledNutrition.fat;
        totalNutrition.fiber += scaledNutrition.fiber;
        totalNutrition.calories += scaledNutrition.calories;
      }
      
      // CRITICAL SAFETY LAYER: Validate and correct nutrition data before serving
      const rawNutrition = {
        protein: Math.round(totalNutrition.protein),
        carbs: Math.round(totalNutrition.carbs),
        fat: Math.round(totalNutrition.fat),
        fiber: Math.round(totalNutrition.fiber),
        calories: Math.round(totalNutrition.calories)
      };
      
      // Validate nutrition data using safety service
      const validationResult = this.nutritionValidator.validateAndCorrectNutrition(rawNutrition, meal.name);
      
      if (validationResult.corrected) {
        console.log(`🛡️ SAFETY CORRECTION applied to ${meal.name}:`, {
          original: rawNutrition,
          corrected: validationResult.nutrition,
          flags: validationResult.validationFlags,
          source: validationResult.correctionSource
        });
      }
      
      // Update meal with validated nutrition
      const enhancedMeal = {
        ...meal,
        nutrition: {
          protein: validationResult.nutrition.protein,
          carbs: validationResult.nutrition.carbs,
          fat: validationResult.nutrition.fat,
          fiber: validationResult.nutrition.fiber || validationResult.nutrition.fiber
        },
        totalCalories: validationResult.nutrition.calories,
        // Add safety metadata for debugging
        nutritionSafety: {
          validated: true,
          corrected: validationResult.corrected,
          flags: validationResult.validationFlags || [],
          correctionSource: validationResult.correctionSource || 'none'
        }
      };
      
      console.log(`✅ Enhanced nutrition for ${meal.name}:`, enhancedMeal.nutrition);
      return enhancedMeal;
      
    } catch (error) {
      console.log(`⚠️  Failed to enhance nutrition for ${meal.name}: ${error.message}`);
      return meal; // Return original meal if enhancement fails
    }
  }

  /**
   * PORTION SCALING SYSTEM
   * 
   * Converts portion descriptions to scale factors for nutrition calculation:
   * - "1 bowl" or "1 cup" = 1.0x
   * - "2 pieces" = 2.0x
   * - "1/2" = 0.5x
   * - "50g" = 0.5x
   * - etc.
   */
  estimatePortionScale(portion) {
    const portionStr = portion.toLowerCase();
    
    if (portionStr.includes('1 bowl') || portionStr.includes('1 cup')) return 1.0;
    if (portionStr.includes('1/2') || portionStr.includes('half')) return 0.5;
    if (portionStr.includes('1/4') || portionStr.includes('quarter')) return 0.25;
    if (portionStr.includes('2 pieces') || portionStr.includes('2 slices')) return 2.0;
    if (portionStr.includes('3 pieces') || portionStr.includes('3 slices')) return 3.0;
    if (portionStr.includes('1 piece') || portionStr.includes('1 slice')) return 1.0;
    if (portionStr.includes('1 tbsp') || portionStr.includes('1 tablespoon')) return 0.15;
    if (portionStr.includes('2 tbsp') || portionStr.includes('2 tablespoons')) return 0.3;
    if (portionStr.includes('1 tsp') || portionStr.includes('1 teaspoon')) return 0.05;
    if (portionStr.includes('50g')) return 0.5;
    if (portionStr.includes('100g')) return 1.0;
    if (portionStr.includes('150g')) return 1.5;
    if (portionStr.includes('200g')) return 2.0;
    
    return 1.0; // Default scale factor
  }

  /**
   * CALORIE CALCULATION SYSTEM
   * 
   * Calculates appropriate daily and meal-specific calorie targets
   * based on user's age, weight, and health goals
   */
  calculateTargetCalories(userProfile) {
    const age = userProfile.age || 25;
    const weight = userProfile.weight || 60;
    const healthGoal = userProfile.healthGoal?.toLowerCase() || 'maintain';
    
    // Base calorie calculation using Harris-Benedict equation
    let bmr = 10 * weight + 6.25 * 170 - 5 * age + 5; // Assuming average height of 170cm
    
    // Activity factor (sedentary to lightly active)
    const tdee = bmr * 1.2;
    
    // Adjust based on health goal
    let targetCalories;
    switch (healthGoal) {
      case 'gain':
        targetCalories = Math.round(tdee + 500); // Surplus for weight gain
        break;
      case 'lose':
        targetCalories = Math.round(tdee - 300); // Deficit for weight loss
        break;
      case 'maintain':
      default:
        targetCalories = Math.round(tdee); // Maintenance calories
        break;
    }
    
    // Ensure minimum calories for health
    targetCalories = Math.max(targetCalories, 1200);
    
    console.log(`🎯 Calculated target calories: ${targetCalories} (${healthGoal} goal, ${age}yo, ${weight}kg)`);
    return targetCalories;
  }

  /**
   * MEAL-SPECIFIC CALORIE TARGETS
   * 
   * Distributes daily calories across meals appropriately
   */
  getMealCalorieTarget(mealType, dailyCalories) {
    const mealDistribution = {
      breakfast: 0.25, // 25% of daily calories
      lunch: 0.35,     // 35% of daily calories
      dinner: 0.30,    // 30% of daily calories
      snacks: 0.10     // 10% of daily calories
    };
    
    const target = Math.round(dailyCalories * mealDistribution[mealType]);
    console.log(`🍽️  ${mealType} calorie target: ${target} (${Math.round(mealDistribution[mealType] * 100)}% of daily)`);
    return target;
  }
}

module.exports = TemplateAIService;
