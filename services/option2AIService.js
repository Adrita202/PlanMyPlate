const { GoogleGenerativeAI } = require('@google/generative-ai');
const Groq = require('groq-sdk');
const axios = require('axios');
const option2MealTemplates = require('../data/option2MealTemplates');
const CsvNutritionService = require('./csvNutritionService');
const NutritionValidationService = require('./nutritionValidationService');

/**
 * OPTION 2 AI SERVICE - Modern Indianised Healthy Meals
 * 
 * This service handles Option 2 meal generation which focuses on:
 * - Modern Indianised healthy meals
 * - Light, balanced, easy-to-make meals
 * - Accessible Indian ingredients (no Western items like hummus, salmon, quinoa)
 * - Separate from Option 1 (traditional/regional meals)
 */
class Option2AIService {
  constructor() {
    console.log('🌟 Initializing Option 2 AI Service (Modern Indianised Healthy Meals)...');
    
    // Initialize AI clients
    if (process.env.GEMINI_API_KEY) {
      this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      this.geminiModel = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      console.log('✅ Gemini AI client initialized for Option 2');
    } else {
      console.log('⚠️  Gemini API key not found for Option 2');
    }
    
    if (process.env.GROQ_API_KEY) {
      this.groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
      console.log('✅ Groq AI client initialized for Option 2');
    } else {
      console.log('⚠️  Groq API key not found for Option 2');
    }
    
    // Spoonacular API for nutrition data
    if (process.env.SPOONACULAR_API_KEY) {
      this.spoonacularApiKey = process.env.SPOONACULAR_API_KEY;
      this.spoonacularBaseUrl = 'https://api.spoonacular.com/recipes';
      console.log('✅ Spoonacular API client initialized for Option 2');
    } else {
      console.log('⚠️  Spoonacular API key not found for Option 2');
    }
    
    // Initialize CSV Nutrition Service as fallback
    this.csvNutritionService = new CsvNutritionService();
    
    // Initialize nutrition validation service (CRITICAL SAFETY LAYER)
    this.nutritionValidator = new NutritionValidationService();
    
    this.currentService = 'gemini';
    this.favoriteUsageCount = {};
    
    console.log('✅ Option 2 AI Service initialized successfully');
  }

  /**
   * MAIN METHOD: GENERATE OPTION 2 MEAL PLAN
   * 
   * Generates modern Indianised healthy meal plan for all meal types
   */
  async generateOption2MealPlan(userProfile) {
    console.log('🌟 Starting Option 2 (Modern Indianised Healthy) meal plan generation...');
    console.log('👤 User profile:', {
      region: userProfile.location?.state,
      healthGoal: userProfile.healthGoal,
      dietType: userProfile.dietType,
      budget: userProfile.budget?.daily,
      favorites: userProfile.favoriteIngredients?.length || 0,
      dislikes: userProfile.dislikedIngredients?.length || 0
    });
    
    const mealPlan = {};
    const mealTypes = ['breakfast', 'lunch', 'dinner', 'snacks'];
    
    // Generate meals for each meal type
    for (const mealType of mealTypes) {
      try {
        console.log(`🍽️ Generating Option 2 ${mealType}...`);
        mealPlan[mealType] = await this.generateOption2Meal(mealType, userProfile);
        console.log(`✅ Option 2 ${mealType} generated: ${mealPlan[mealType].premium?.name}`);
      } catch (error) {
        console.error(`❌ Failed to generate Option 2 ${mealType}:`, error.message);
        // Use fallback for this meal type
        mealPlan[mealType] = this.getOption2FallbackMeal(mealType, userProfile);
      }
    }
    
    console.log('✅ Option 2 meal plan generation completed');
    return mealPlan;
  }

  /**
   * GENERATE SINGLE OPTION 2 MEAL
   * 
   * Generates a single meal for Option 2 (modern Indianised healthy)
   */
  async generateOption2Meal(mealType, userProfile) {
    // Ensure mealType is valid
    if (!mealType || !['breakfast', 'lunch', 'dinner', 'snacks'].includes(mealType)) {
      console.log(`⚠️  Invalid mealType: ${mealType}, using fallback meal`);
      return this.getOption2FallbackMeal('breakfast', userProfile);
    }
    
    // Get available Option 2 templates for the meal type
    const availableTemplates = this.getAvailableOption2Templates(mealType, userProfile);
    
    if (!availableTemplates || availableTemplates.length === 0) {
      console.log(`⚠️  No Option 2 templates available for ${mealType}, using fallback meal`);
      return this.getOption2FallbackMeal(mealType, userProfile);
    }
    
    // Build AI prompt for Option 2 template selection
    const aiPrompt = this.buildOption2SelectionPrompt(availableTemplates, userProfile, mealType);
    
    // Get AI selection
    const aiSelection = await this.callAIWithFallback(aiPrompt);
    
    // Process AI selection and return Option 2 meal
    return await this.processOption2AISelection(aiSelection, availableTemplates, userProfile, mealType);
  }

  /**
   * GET AVAILABLE OPTION 2 TEMPLATES
   * 
   * Filters Option 2 templates based on user profile
   */
  getAvailableOption2Templates(mealType, userProfile) {
    // Get templates for this meal type
    const templates = option2MealTemplates[mealType];
    if (!templates || !Array.isArray(templates) || templates.length === 0) {
      console.log(`⚠️  No Option 2 templates available for ${mealType}`);
      return [];
    }
    
    console.log(`🔍 Starting with ${templates.length} Option 2 templates for ${mealType}`);
    
    // Create a copy for filtering
    let filteredTemplates = [...templates];
    
    // Filter by health goal (convert to lowercase for consistency)
    if (userProfile.healthGoal) {
      const healthGoal = userProfile.healthGoal.toLowerCase();
      const beforeCount = filteredTemplates.length;
      filteredTemplates = filteredTemplates.filter(template => 
        template.healthGoals.includes(healthGoal)
      );
      console.log(`🎯 Health goal '${healthGoal}': ${beforeCount} → ${filteredTemplates.length} templates`);
      
      // If no templates match health goal, fall back to 'maintain' templates
      if (filteredTemplates.length === 0 && healthGoal !== 'maintain') {
        console.log(`⚠️  No templates for '${healthGoal}', falling back to 'maintain' templates`);
        filteredTemplates = templates.filter(template => 
          template.healthGoals.includes('maintain')
        );
        console.log(`🔄 Fallback to 'maintain': ${filteredTemplates.length} templates`);
      }
    }
    
    // Filter by diet type (be less strict)
    if (userProfile.dietType && userProfile.dietType !== 'both') {
      const dietType = userProfile.dietType.toLowerCase();
      const beforeCount = filteredTemplates.length;
      filteredTemplates = filteredTemplates.filter(template => {
        if (dietType === 'vegetarian') {
          return template.dietaryTags.includes('vegetarian') || 
                 !template.dietaryTags.includes('non_vegetarian');
        } else if (dietType === 'non_vegetarian') {
          return template.dietaryTags.includes('non_vegetarian') || 
                 template.dietaryTags.includes('vegetarian');
        }
        return true;
      });
      console.log(`🥗 Diet type '${dietType}': ${beforeCount} → ${filteredTemplates.length} templates`);
      
      // If no templates match diet type, be more lenient
      if (filteredTemplates.length === 0) {
        console.log(`⚠️  No templates for diet '${dietType}', using all templates`);
        filteredTemplates = templates.filter(template => 
          template.healthGoals.includes(userProfile.healthGoal?.toLowerCase() || 'maintain')
        );
        console.log(`🔄 Diet fallback: ${filteredTemplates.length} templates`);
      }
    }
    
    // Filter by budget (be more lenient)
    if (userProfile.budget?.daily) {
      const beforeCount = filteredTemplates.length;
      const dailyBudget = userProfile.budget.daily;
      const mealBudget = Math.floor(dailyBudget / 4); // Divide by 4 meals
      
      filteredTemplates = filteredTemplates.filter(template => {
        if (!template.option2 || !template.option2.totalPrice) {
          console.log(`⚠️  Invalid template price for ${template.name}`);
          return false;
        }
        return template.option2.totalPrice <= mealBudget;
      });
      console.log(`💰 Budget ₹${mealBudget}/meal: ${beforeCount} → ${filteredTemplates.length} templates`);
      
      // If no templates match budget, increase budget tolerance
      if (filteredTemplates.length === 0) {
        console.log(`⚠️  No templates within budget, increasing tolerance`);
        const relaxedBudget = Math.floor(dailyBudget / 2); // More lenient budget
        filteredTemplates = templates.filter(template => {
          if (!template.option2 || !template.option2.totalPrice) return false;
          return template.option2.totalPrice <= relaxedBudget;
        });
        console.log(`🔄 Budget fallback (₹${relaxedBudget}): ${filteredTemplates.length} templates`);
      }
    }
    
    // Filter out templates with disliked ingredients (be less strict)
    if (userProfile.dislikedIngredients?.length > 0) {
      const beforeCount = filteredTemplates.length;
      filteredTemplates = filteredTemplates.filter(template => {
        if (!template.option2 || !template.option2.items) {
          console.log(`⚠️  Invalid template items for ${template.name}`);
          return false;
        }
        return !this.containsDislikedIngredients(template.option2.items, userProfile.dislikedIngredients);
      });
      console.log(`❌ Dislikes filter: ${beforeCount} → ${filteredTemplates.length} templates`);
      
      // If no templates after dislikes filter, be more lenient
      if (filteredTemplates.length === 0) {
        console.log(`⚠️  All templates contain disliked ingredients, using all templates`);
        filteredTemplates = templates.filter(template => 
          template.healthGoals.includes(userProfile.healthGoal?.toLowerCase() || 'maintain')
        );
        console.log(`🔄 Dislikes fallback: ${filteredTemplates.length} templates`);
      }
    }
    
    // Final validation: ensure all remaining templates have valid option2 property
    filteredTemplates = filteredTemplates.filter(template => {
      if (!template.option2 || !template.option2.name || !template.option2.description) {
        console.log(`⚠️  Invalid Option 2 template structure for ${template.name}`);
        return false;
      }
      return true;
    });
    
    console.log(`📊 Final filtered Option 2 templates for ${mealType}: ${filteredTemplates.length}`);
    
    // If still no templates, return at least one template
    if (filteredTemplates.length === 0) {
      console.log(`⚠️  No templates after all filtering, returning first available template`);
      const validTemplates = templates.filter(template => 
        template.option2 && template.option2.name && template.option2.description
      );
      return validTemplates.slice(0, 1);
    }
    
    return filteredTemplates;
  }

  /**
   * BUILD OPTION 2 SELECTION PROMPT
   * 
   * Creates AI prompt for selecting Option 2 templates
   * CRITICAL: Focus on specific customizations, not full meal plans
   */
  buildOption2SelectionPrompt(templates, userProfile, mealType) {
    const templateList = templates.map((template, index) => 
      // IMPORTANT: Adding an "id" makes it easier for the AI to reference
      `{ "id": ${index + 1}, "name": "${template.option2.name}", "description": "${template.option2.description}", "price": ${template.option2.totalPrice} }`
    ).join(',\n');
    
    const favorites = userProfile.favoriteIngredients?.join(', ') || 'none';
    const dislikes = userProfile.dislikedIngredients?.join(', ') || 'none';

    // Calculate target calories if not available
    let mealTargetCalories = 400; // Default
    if (userProfile.targetCalories) {
      mealTargetCalories = Math.round(userProfile.targetCalories * (mealType === 'snacks' ? 0.1 : 0.3));
    } else if (userProfile.weight) {
      // Estimate based on weight if targetCalories not available
      const baseCalories = userProfile.weight * 15; // Rough estimate
      mealTargetCalories = Math.round(baseCalories * (mealType === 'snacks' ? 0.1 : 0.3));
    }

    return `You are a logical and precise meal planning AI. Your goal is to select the single best meal from the list below that fits the user's profile and provide a brief, one-paragraph customization for it.

**CONTEXT:**
- **User Profile:**
  - Health Goal: ${userProfile.healthGoal} (This is the primary objective)
  - Diet Type: ${userProfile.dietType} (This is a non-negotiable rule)
  - Favorite Ingredients: ${favorites}
  - Dislikes/Allergies: ${dislikes} (These ingredients are forbidden)
- **Meal Details:**
  - Meal Type: ${mealType}
  - Approximate Calorie Target: ${mealTargetCalories} calories

**AVAILABLE MEALS (JSON Array):**
[
${templateList}
]

**DECISION-MAKING RULES (Follow in this exact order):**
1.  **Diet is Supreme:** Your selection and customization MUST strictly adhere to the user's \`dietType\`. NEVER suggest an ingredient that violates this rule, even if it is a favorite. If a favorite contradicts the diet, you MUST ignore that favorite.
2.  **Dislikes are Forbidden:** You MUST eliminate any meal that contains an ingredient from the \`dislikes\` list.
3.  **Health Goal Guides Customization:** Your customization text MUST directly support the user's \`healthGoal\`:
    - If GOAL is 'gain': Suggest adding healthy calories via protein (paneer, eggs, legumes) or healthy fats.
    - If GOAL is 'lose': Suggest reducing calories by adding vegetables, using less oil, or suggesting baked instead of fried.
    - If GOAL is 'maintain': Suggest balancing the meal with nutrient-dense additions.
4.  **Favorites are an Enhancement:** After following all the rules above, if a favorite ingredient is compatible, try to incorporate it into your customization.

**YOUR TASK:**
Review the context and available meals, apply the rules, and respond ONLY with a valid JSON object. Do not add any other text, explanations, or greetings. Your entire response must be the JSON object.

**JSON OUTPUT FORMAT:**
{
  "selectedTemplateId": <the id of the meal you chose>,
  "customizationText": "<Your brief, one-paragraph customization text here.>"
}`;
  }

  /**
   * CALL AI WITH FALLBACK
   * 
   * Tries Gemini first, then Groq, then random selection
   */
  async callAIWithFallback(prompt) {
    // Try Gemini first
    if (this.geminiModel) {
      try {
        console.log('🤖 Calling Gemini for Option 2 selection...');
        const result = await this.geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log('✅ Gemini responded for Option 2');
        return this.parseAIResponse(text);
      } catch (error) {
        console.log('⚠️  Gemini failed for Option 2, trying Groq...', error.message);
      }
    }
    
    // Try Groq as fallback
    if (this.groq) {
      try {
        console.log('🤖 Calling Groq for Option 2 selection...');
        const completion = await this.groq.chat.completions.create({
          messages: [{ role: "user", content: prompt }],
          model: "llama3-8b-8192",
          temperature: 0.7,
          max_tokens: 500
        });
        
        const text = completion.choices[0]?.message?.content;
        console.log('✅ Groq responded for Option 2');
        return this.parseAIResponse(text);
      } catch (error) {
        console.log('⚠️  Groq failed for Option 2, using random selection...', error.message);
      }
    }
    
    // Random fallback
    console.log('🎲 Using random selection for Option 2');
    return {
      // Keep keys consistent with parsing/processing path
      selectedTemplateId: 1,
      customizationText: "Add seasonal vegetables for better nutrition",
      reasoning: "Random selection due to AI service unavailability"
    };
  }

  /**
   * PARSE AI RESPONSE
   * 
   * Parses AI response to extract template selection
   */
  parseAIResponse(responseText) {
    try {
      // Clean and parse JSON response
      let cleanedResponse = responseText.trim();
      cleanedResponse = cleanedResponse.replace(/^```(?:json)?\s*/i, '');
      cleanedResponse = cleanedResponse.replace(/\s*```\s*$/i, '');
      
      const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanedResponse = jsonMatch[0];
      }
      
      return JSON.parse(cleanedResponse);
    } catch (error) {
      console.log('⚠️  Failed to parse AI response, using fallback');
      return {
        // Keep keys consistent with processing
        selectedTemplateId: 1,
        customizationText: "Add healthy vegetables",
        reasoning: "Fallback due to parsing error"
      };
    }
  }

  /**
   * PROCESS OPTION 2 AI SELECTION
   * 
   * Processes AI selection and returns formatted Option 2 meal
   */
  async processOption2AISelection(aiSelection, templates, userProfile, mealType) {
    const templateIndex = (aiSelection.selectedTemplateId || 1) - 1;
    const selectedTemplate = templates[templateIndex] || templates[0];
    
    if (!selectedTemplate) {
      console.log('⚠️  No template selected, using fallback');
      return this.getOption2FallbackMeal(mealType, userProfile);
    }
    
    console.log(`✅ Selected Option 2 template: ${selectedTemplate.option2?.name || selectedTemplate.name}`);
    
    // FIX: Add proper null checks for option2 property
    if (!selectedTemplate.option2) {
      console.log('⚠️  Selected template has no option2 property, using fallback');
      return this.getOption2FallbackMeal(mealType, userProfile);
    }
    
    // Get the Option 2 meal data
    let option2Meal = selectedTemplate.option2;
    if (!option2Meal || !option2Meal.name || !option2Meal.description) {
      console.log('⚠️  Invalid Option 2 meal structure:', selectedTemplate);
      return this.getOption2FallbackMeal(mealType, userProfile);
    }
    
    // Apply customizations
    if (aiSelection.customizationText) {
      option2Meal = this.applyOption2Customizations(option2Meal, aiSelection.customizationText, userProfile);
    }
    
    // Apply automatic personalization
    option2Meal = this.applyOption2Personalization(option2Meal, userProfile);
    
    // Enhance with nutrition data
    const enhancedMeal = await this.enhanceMealWithNutrition(option2Meal);
    
    // Return in the expected format (Option 2 only returns premium option)
    return {
      premium: {
        ...enhancedMeal,
        customizations: aiSelection.customizationText // Add customizations to the meal data
      },
      generatedBy: 'option2_ai',
      aiService: this.currentService,
      reasoning: aiSelection.reasoning
    };
  }

  /**
   * ENHANCE TRADITIONAL MEAL
   * 
   * Takes a traditional meal selected by AI and enhances it with modern healthy alternatives
   */
  async enhanceTraditionalMeal(traditionalMeal, customizations, mealType, userProfile) {
    if (!traditionalMeal || !mealType) {
      throw new Error('Invalid traditional meal or meal type');
    }

    console.log(`🔄 Enhancing traditional meal "${traditionalMeal.name}" with Option 2 customizations`);

    // Start with the traditional meal structure
    let enhancedMeal = {
      ...traditionalMeal,
      items: [...(traditionalMeal.items || [])],
      customizations: customizations // Store original AI customizations
    };

    // Apply modern healthy alternatives based on meal type
    switch (mealType) {
      case 'breakfast':
        if (traditionalMeal.name.toLowerCase().includes('paratha')) {
          enhancedMeal.name = traditionalMeal.name.replace('Paratha', 'Multigrain Paratha');
          enhancedMeal.description = 'Made with mixed grains (jowar, bajra, ragi) for better nutrition';
        } else if (traditionalMeal.name.toLowerCase().includes('poha')) {
          enhancedMeal.name += ' with Sprouts';
          enhancedMeal.description = 'Enriched with mixed sprouts and vegetables';
        }
        break;

      case 'lunch':
        if (traditionalMeal.name.toLowerCase().includes('rice')) {
          enhancedMeal.name = traditionalMeal.name.replace('Rice', 'Brown Rice');
          enhancedMeal.description = 'Made with fiber-rich brown rice';
        }
        // Add more protein if needed
        if (userProfile.healthGoal === 'gain' && userProfile.dietType !== 'vegetarian') {
          enhancedMeal.name += ' with Grilled Chicken';
          enhancedMeal.description += ' and lean protein';
        }
        break;

      case 'dinner':
        // Make dinner lighter and more protein-focused
        if (traditionalMeal.name.toLowerCase().includes('curry')) {
          enhancedMeal.name = 'Light ' + traditionalMeal.name;
          enhancedMeal.description = 'Made with minimal oil and extra vegetables';
        }
        break;

      case 'snacks':
        // Make snacks healthier
        if (traditionalMeal.name.toLowerCase().includes('pakora') || traditionalMeal.name.toLowerCase().includes('fritters')) {
          enhancedMeal.name = traditionalMeal.name.replace('Pakora', 'Baked Pakora').replace('Fritters', 'Baked Fritters');
          enhancedMeal.description = 'Baked instead of fried, with mixed vegetables';
        }
        break;
    }

    // Apply any specific AI customizations
    if (customizations) {
      enhancedMeal = this.applyOption2Customizations(enhancedMeal, customizations, userProfile);
    }

    // Enhance with nutrition data
    return {
      premium: await this.enhanceMealWithNutrition(enhancedMeal)
    };
  }

  /**
   * APPLY OPTION 2 CUSTOMIZATIONS
   * 
   * Applies AI-suggested customizations to Option 2 meals
   * CRITICAL: Validates customizations to prevent full meal plans
   */
  applyOption2Customizations(meal, customizations, userProfile) {
    console.log(`🔧 Applying Option 2 customizations: ${customizations}`);
    
    // CRITICAL SAFETY CHECK: Prevent full meal plans from being displayed
    if (!customizations || typeof customizations !== 'string') {
      console.log('⚠️  Invalid customizations, using default');
      customizations = "Add seasonal vegetables for better nutrition";
    }
    
    // Check if customization is too long or contains meal plan indicators
    const customText = customizations.toLowerCase();
    const isTooLong = customizations.length > 200;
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
      customizations = "Add seasonal vegetables and adjust portion size based on health goals";
    }
    
    let customizedMeal = {
      ...meal,
      items: [...(meal.items || [])]
    };
    
    // Parse customizations for item replacements
    const customTextLower = customizations.toLowerCase();
    
    // Handle item replacements
    if (customTextLower.includes('instead of') || customTextLower.includes('replace')) {
      // Find items to replace
      const itemsToRemove = customizedMeal.items.filter(item => {
        const itemName = item.item.toLowerCase();
        return customTextLower.includes(itemName);
      });
      
      // Remove old items
      itemsToRemove.forEach(item => {
        const index = customizedMeal.items.findIndex(i => i.item === item.item);
        if (index !== -1) {
          customizedMeal.items.splice(index, 1);
          customizedMeal.totalCalories -= (item.calories || 0);
          customizedMeal.totalPrice -= (item.price || 0);
        }
      });
      
      // Add new items based on customization
      if (customTextLower.includes('tandoori chicken')) {
        customizedMeal.items.push({
          item: 'Tandoori Chicken',
          portion: '1 piece',
          calories: 180,
          price: 60
        });
        customizedMeal.totalCalories += 180;
        customizedMeal.totalPrice += 60;
      }
    }
    
    // Add protein for weight gain
    if (customTextLower.includes('protein') && userProfile.healthGoal === 'gain') {
      if (userProfile.dietType === 'vegetarian' && customTextLower.includes('paneer')) {
        customizedMeal.items.push({
          item: 'Extra Paneer',
          portion: '50g',
          calories: 100,
          price: 20
        });
        customizedMeal.description += ' + Extra paneer';
        customizedMeal.totalCalories += 100;
        customizedMeal.totalPrice += 20;
      } else if (userProfile.dietType === 'non_vegetarian' && customTextLower.includes('chicken')) {
        customizedMeal.items.push({
          item: 'Extra Chicken',
          portion: '50g',
          calories: 120,
          price: 25
        });
        customizedMeal.description += ' + Extra chicken';
        customizedMeal.totalCalories += 120;
        customizedMeal.totalPrice += 25;
      }
    }
    
    // Add vegetables for health
    if (customTextLower.includes('vegetable')) {
      customizedMeal.items.push({
        item: 'Seasonal Vegetables',
        portion: '1 small bowl',
        calories: 30,
        price: 10
      });
      customizedMeal.description += ' + Seasonal vegetables';
      customizedMeal.totalCalories += 30;
      customizedMeal.totalPrice += 10;
    }
    
    // Update description to reflect all changes
    customizedMeal.description = customizedMeal.items
      .map(item => `${item.portion} ${item.item}`)
      .join(' + ');
    
    // Store the validated customization
    customizedMeal.customizations = customizations;
    
    return customizedMeal;
  }

  /**
   * APPLY OPTION 2 PERSONALIZATION
   * 
   * Adds user favorites and avoids dislikes in Option 2 meals
   */
  applyOption2Personalization(meal, userProfile) {
    let personalizedMeal = { ...meal };
    
    // Add favorite ingredients (limit to avoid overuse)
    if (userProfile.favoriteIngredients?.length > 0) {
      const favorites = userProfile.favoriteIngredients;
      const unusedFavorites = favorites.filter(fav => 
        !personalizedMeal.description.toLowerCase().includes(fav.toLowerCase()) &&
        (this.favoriteUsageCount[fav] || 0) < 2
      );
      
      if (unusedFavorites.length > 0) {
        const favoriteToAdd = unusedFavorites[0];
        if (this.isIngredientAppropriateForOption2(favoriteToAdd, meal, userProfile)) {
          personalizedMeal.description += ` + ${favoriteToAdd}`;
          personalizedMeal.totalCalories += 25;
          personalizedMeal.totalPrice += 8;
          this.favoriteUsageCount[favoriteToAdd] = (this.favoriteUsageCount[favoriteToAdd] || 0) + 1;
          console.log(`✅ Added favorite ${favoriteToAdd} to Option 2 meal`);
        }
      }
    }
    
    return personalizedMeal;
  }

  /**
   * CHECK IF INGREDIENT IS APPROPRIATE FOR OPTION 2
   * 
   * Ensures added ingredients make sense for modern healthy meals
   * CRITICAL: Respects diet type restrictions
   */
  isIngredientAppropriateForOption2(ingredient, meal, userProfile) {
    const ingredientLower = ingredient.toLowerCase();
    
    // CRITICAL: Check diet compatibility first
    const dietType = userProfile.dietType?.toLowerCase() || 'vegetarian';
    if (dietType === 'vegetarian' && this.isNonVegetarianIngredient(ingredientLower)) {
      return false;
    }
    
    const healthyIngredients = [
      'spinach', 'broccoli', 'quinoa', 'oats', 'nuts', 'seeds',
      'paneer', 'tofu', 'sprouts', 'yogurt', 'fruits', 'vegetables'
    ];
    
    return healthyIngredients.some(healthy => 
      ingredientLower.includes(healthy.toLowerCase())
    );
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
   * ENHANCE MEAL WITH NUTRITION
   * 
   * Uses CSV dataset and Spoonacular API for accurate nutrition
   */
  async enhanceMealWithNutrition(meal) {
    if (!meal || !meal.name) {
      console.log('⚠️  Invalid meal object for nutrition enhancement:', meal);
      return meal || { name: 'Unknown Meal', items: [], totalCalories: 0, totalPrice: 0 };
    }
    
    try {
      console.log(`🍽️  Enhancing Option 2 nutrition for: ${meal.name}`);
      
      let totalNutrition = { protein: 0, carbs: 0, fat: 0, fiber: 0, calories: 0 };
      
      // Process each item if available
      if (meal.items && Array.isArray(meal.items)) {
        for (const item of meal.items) {
          const nutrition = await this.fetchNutritionData(item.item, 100, 'g');
          
          const scaleFactor = this.estimatePortionScale(item.portion);
          const scaledNutrition = {
            protein: Math.round(nutrition.protein * scaleFactor),
            carbs: Math.round(nutrition.carbs * scaleFactor),
            fat: Math.round(nutrition.fat * scaleFactor),
            fiber: Math.round(nutrition.fiber * scaleFactor),
            calories: Math.round(nutrition.calories * scaleFactor)
          };
          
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
          console.log(`🛡️ SAFETY CORRECTION applied to Option 2 ${meal.name}:`, {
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
        
        console.log(`✅ Enhanced Option 2 nutrition for ${meal.name}`);
        return enhancedMeal;
      }
      
      return meal;
    } catch (error) {
      console.log(`⚠️  Failed to enhance Option 2 nutrition: ${error.message}`);
      return meal;
    }
  }

  /**
   * FETCH NUTRITION DATA
   * 
   * Uses CSV dataset as primary, Spoonacular as secondary, hardcoded as fallback
   */
  async fetchNutritionData(ingredientName, amount = 100, unit = 'g') {
    // Try CSV dataset first (more reliable for Indian foods)
    try {
      console.log('🔄 Trying CSV dataset...');
      const csvNutrition = this.csvNutritionService.getNutritionData(ingredientName, amount, unit);
      if (csvNutrition) {
        console.log(`✅ Found nutrition data in CSV for ${ingredientName}`);
        return csvNutrition;
      }
    } catch (error) {
      console.log(`⚠️ CSV dataset failed for ${ingredientName}: ${error.message}`);
    }

    // Try Spoonacular as fallback
    if (this.spoonacularApiKey) {
      try {
        console.log(`🔍 Fetching nutrition for: ${ingredientName} (${amount}${unit})`);
        const response = await axios.get(`${this.spoonacularBaseUrl}/food/ingredients/search`, {
          params: {
            apiKey: this.spoonacularApiKey,
            query: ingredientName,
            number: 1
          }
        });

        if (response.data.results && response.data.results.length > 0) {
          const ingredientId = response.data.results[0].id;
          const nutritionResponse = await axios.get(`${this.spoonacularBaseUrl}/food/ingredients/${ingredientId}/information`, {
            params: {
              apiKey: this.spoonacularApiKey,
              amount: amount,
              unit: unit
            }
          });

          const nutrition = nutritionResponse.data.nutrition;
          return {
            protein: Math.round(nutrition.nutrients.find(n => n.name === 'Protein')?.amount || 0),
            carbs: Math.round(nutrition.nutrients.find(n => n.name === 'Carbohydrates')?.amount || 0),
            fat: Math.round(nutrition.nutrients.find(n => n.name === 'Fat')?.amount || 0),
            fiber: Math.round(nutrition.nutrients.find(n => n.name === 'Fiber')?.amount || 0),
            calories: Math.round(nutrition.nutrients.find(n => n.name === 'Calories')?.amount || 0)
          };
        }
      } catch (error) {
        console.log(`⚠️ Spoonacular failed for ${ingredientName}: ${error.message}`);
      }
    }

    console.log('⚠️ Using hardcoded fallback');
    return this.getFallbackNutrition(ingredientName);
  }

  /**
   * ESTIMATE PORTION SCALE
   * 
   * Converts portion descriptions to scale factors
   */
  estimatePortionScale(portion) {
    const portionLower = portion.toLowerCase();
    
    if (portionLower.includes('1 bowl') || portionLower.includes('1 cup')) return 1.2;
    if (portionLower.includes('2 pieces') || portionLower.includes('2 cups')) return 1.5;
    if (portionLower.includes('1 piece') || portionLower.includes('1 small')) return 0.8;
    if (portionLower.includes('1 tbsp') || portionLower.includes('1 tsp')) return 0.1;
    if (portionLower.includes('1 glass')) return 1.0;
    
    return 1.0; // Default scale
  }

  /**
   * GET FALLBACK NUTRITION
   * 
   * Provides basic nutrition estimates for common ingredients
   */
  getFallbackNutrition(ingredientName) {
    const fallbackData = {
      'rice': { protein: 3, carbs: 28, fat: 0, fiber: 0, calories: 130 },
      'dal': { protein: 9, carbs: 20, fat: 1, fiber: 8, calories: 116 },
      'paneer': { protein: 18, carbs: 1, fat: 20, fiber: 0, calories: 265 },
      'chicken': { protein: 25, carbs: 0, fat: 14, fiber: 0, calories: 215 },
      'vegetables': { protein: 2, carbs: 5, fat: 0, fiber: 3, calories: 25 },
      'roti': { protein: 3, carbs: 15, fat: 1, fiber: 2, calories: 80 },
      'curd': { protein: 3, carbs: 4, fat: 3, fiber: 0, calories: 60 }
    };
    
    const ingredient = ingredientName.toLowerCase();
    for (const [key, nutrition] of Object.entries(fallbackData)) {
      if (ingredient.includes(key)) {
        return nutrition;
      }
    }
    
    // Default fallback
    return { protein: 3, carbs: 15, fat: 2, fiber: 1, calories: 85 };
  }

  /**
   * CHECK IF MEAL CONTAINS DISLIKED INGREDIENTS
   */
  containsDislikedIngredients(items, dislikedIngredients) {
    return dislikedIngredients.some(dislike => 
      items.some(item => 
        item.item.toLowerCase().includes(dislike.toLowerCase())
      )
    );
  }

  /**
   * GET OPTION 2 FALLBACK MEAL
   * 
   * Provides a basic Option 2 meal when AI fails
   */
  getOption2FallbackMeal(mealType, userProfile) {
    const fallbackMeals = {
      breakfast: {
        premium: {
          name: 'Healthy Oats Bowl',
          description: 'Oats with fruits and nuts',
          items: [
            { item: 'Oats', portion: '1 bowl', calories: 150, price: 20 },
            { item: 'Mixed fruits', portion: '1 cup', calories: 80, price: 25 },
            { item: 'Nuts', portion: '1 tbsp', calories: 50, price: 15 }
          ],
          totalCalories: 280,
          totalPrice: 60,
          recipe: 'Cook oats with milk, add fresh fruits and nuts. A healthy modern breakfast.'
        }
      },
      lunch: {
        premium: {
          name: 'Grilled Paneer Bowl',
          description: 'Grilled paneer with brown rice',
          items: [
            { item: 'Grilled paneer', portion: '100g', calories: 250, price: 40 },
            { item: 'Brown rice', portion: '1 bowl', calories: 180, price: 20 }
          ],
          totalCalories: 430,
          totalPrice: 60,
          recipe: 'Grill paneer with spices, serve with brown rice.'
        }
      },
      dinner: {
        premium: {
          name: 'Vegetable Soup',
          description: 'Mixed vegetable soup with bread',
          items: [
            { item: 'Vegetable soup', portion: '1 bowl', calories: 120, price: 25 },
            { item: 'Whole wheat bread', portion: '2 slices', calories: 140, price: 15 }
          ],
          totalCalories: 260,
          totalPrice: 40,
          recipe: 'Prepare mixed vegetable soup, serve with bread.'
        }
      },
      snacks: {
        premium: {
          name: 'Fruit Bowl',
          description: 'Mixed seasonal fruits',
          items: [
            { item: 'Mixed fruits', portion: '1 bowl', calories: 100, price: 30 }
          ],
          totalCalories: 100,
          totalPrice: 30,
          recipe: 'Mix seasonal fruits for a healthy snack.'
        }
      }
    };
    
    return {
      premium: fallbackMeals[mealType]?.premium || fallbackMeals.breakfast.premium,
      generatedBy: 'option2_fallback',
      reasoning: 'Fallback meal due to service unavailability'
    };
  }
}

module.exports = Option2AIService;
