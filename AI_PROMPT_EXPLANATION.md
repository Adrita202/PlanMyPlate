# AI Prompt System Explanation for PlanMyPlate

## Overview: Lightweight Template-Based AI Approach

Our system uses a **"Lightweight Template-Based AI"** approach instead of full AI meal generation. This approach:

1. **Reduces API token usage** (cheaper and faster)
2. **Ensures logical meal combinations** (no weird combinations like "Chai with Mishti Doi")
3. **Provides reliable fallbacks** (works even if AI is down)
4. **Uses AI for selection, not generation**

## How AI Prompts Work with Templates

### Step 1: Template Filtering
```javascript
// Before AI gets involved, we filter templates based on user preferences
const filteredTemplates = regionTemplates.filter(template => {
  // Budget filter: Only show meals within 40% of daily budget
  const maxBudget = budget * 0.4;
  if (template.option1.totalPrice > maxBudget && template.option2.totalPrice > maxBudget) {
    return false;
  }
  
  // Health goal filter: Match user's health objective
  if (!template.healthGoals.includes(healthGoal)) {
    return false;
  }
  
  // Dietary preference filter: Respect vegetarian/non-vegetarian choice
  if (dietType === 'vegetarian' && template.dietaryTags.includes('non_vegetarian')) {
    return false;
  }
  
  return true;
});
```

### Step 2: Building the AI Prompt
Instead of asking AI to generate meals, we ask it to **select** from pre-defined templates:

```javascript
// Lightweight prompt that asks AI to SELECT, not GENERATE
const prompt = `Select 2 meal templates for ${mealType} based on user preferences:

USER: ${userProfile.name}, ${userProfile.age}yo, ${userProfile.location?.state}, ₹${budget} budget, ${userProfile.healthGoal} goal, ${userProfile.dietType}
FAVORITES: ${favorites.join(', ') || 'None'}
DISLIKES: ${dislikes.join(', ') || 'None'}

AVAILABLE TEMPLATES:
${templateSummary}

RULES:
- Pick 2 different templates (1 basic, 1 premium)
- Basic should be budget-friendly (under ₹${Math.floor(budget * 0.3)})
- Premium can be slightly more expensive
- Consider user's health goal and dietary preferences
- Avoid disliked ingredients

RESPONSE FORMAT (JSON only):
{
  "basicTemplate": 1,
  "premiumTemplate": 2,
  "customizations": {
    "basic": "Add spinach if user likes it",
    "premium": "Use apple instead of banana if user dislikes banana"
  }
}`;
```

### Step 3: AI Service Selection
We try multiple AI services in sequence:

```javascript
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
```

### Step 4: Processing AI Response
After AI selects templates, we process the response:

```javascript
async processAISelection(aiData, templates, userProfile) {
  const basicIndex = (aiData.basicTemplate || 1) - 1;
  const premiumIndex = (aiData.premiumTemplate || 2) - 1;
  
  const basicTemplate = templates[basicIndex] || templates[0];
  const premiumTemplate = templates[premiumIndex] || templates[1];
  
  // Apply customizations (simple text modifications)
  const basic = this.applyCustomizations(basicTemplate.option1, aiData.customizations?.basic, userProfile);
  const premium = this.applyCustomizations(premiumTemplate.option2, aiData.customizations?.premium, userProfile);
  
  // STEP 6: ENHANCE WITH REAL-TIME NUTRITION DATA
  // This is where Spoonacular API comes in - not for meal generation, but for accurate nutrition
  const enhancedBasic = await this.enhanceMealWithNutrition(basic);
  const enhancedPremium = await this.enhanceMealWithNutrition(premium);
  
  return { basic: enhancedBasic, premium: enhancedPremium };
}
```

## Example AI Prompt and Response

### Input Prompt (for breakfast):
```
Select 2 meal templates for breakfast based on user preferences:

USER: John, 25yo, maharashtra, ₹200 budget, maintain goal, vegetarian
FAVORITES: spinach, oats
DISLIKES: banana
AVAILABLE TEMPLATES:
1. Vada Pav Combo (₹35) + Corn Flakes Bowl (₹60)
2. Poha Combo (₹45) + Oats Bowl (₹72)

RULES:
- Pick 2 different templates (1 basic, 1 premium)
- Basic should be budget-friendly (under ₹60)
- Premium can be slightly more expensive
- Consider user's health goal and dietary preferences
- Avoid disliked ingredients

RESPONSE FORMAT (JSON only):
{
  "basicTemplate": 1,
  "premiumTemplate": 2,
  "customizations": {
    "basic": "Add spinach if user likes it",
    "premium": "Use apple instead of banana if user dislikes banana"
  }
}
```

### AI Response:
```json
{
  "basicTemplate": 1,
  "premiumTemplate": 2,
  "customizations": {
    "basic": "Add spinach to vada pav",
    "premium": "Use apple instead of banana in oats bowl"
  }
}
```

### Final Result:
- **Basic Option**: Vada Pav Combo + Spinach (enhanced with real-time nutrition)
- **Premium Option**: Oats Bowl with Apple instead of Banana (enhanced with real-time nutrition)

## Why This Approach Works Better

### 1. **Token Efficiency**
- Traditional approach: "Generate a complete meal plan" (1000+ tokens)
- Our approach: "Select from these 6 options" (200-300 tokens)

### 2. **Logical Combinations**
- Templates ensure meals make sense (no "Chai with Mishti Doi")
- AI only selects, doesn't create weird combinations

### 3. **Reliable Fallbacks**
- If AI fails → Smart random selection
- If templates missing → Hardcoded fallback meals
- System always works

### 4. **Real-time Nutrition**
- Spoonacular API provides accurate nutrition data
- No hardcoded nutrition values
- Dynamic scaling based on portions

## API Usage Summary

| API | Purpose | When Used |
|-----|---------|-----------|
| **Gemini AI** | Template selection | Primary AI service |
| **Groq AI** | Template selection | Secondary/fallback AI service |
| **Spoonacular** | Nutrition data | Real-time nutrition enhancement |

## Flow Diagram

```
User Request
    ↓
Filter Templates (Budget, Health, Diet)
    ↓
Build Lightweight AI Prompt
    ↓
Call AI (Gemini → Groq → Fallback)
    ↓
Process AI Selection
    ↓
Apply Customizations
    ↓
Enhance with Spoonacular Nutrition
    ↓
Return Complete Meal Plan
```

This approach gives us the best of both worlds: AI intelligence for personalization and template reliability for logical meal combinations.
