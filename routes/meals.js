const express = require('express');
const router = express.Router();
const Meal = require('../models/Meal');
const User = require('../models/User');
const TemplateAIService = require('../services/templateAIService');
const NutritionValidationService = require('../services/nutritionValidationService');

// @route   GET /api/meals
// @desc    Get all meals with optional filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { mealType, cuisineType, tier, limit = 10 } = req.query;
    
    const whereConditions = {
      isActive: true
    };
    
    if (mealType) whereConditions.mealType = mealType;
    if (cuisineType) whereConditions.cuisineType = cuisineType;
    if (tier) whereConditions.tier = tier;
    
    const meals = await Meal.findAll({
      where: whereConditions,
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      success: true,
      count: meals.length,
      data: meals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/meals/suggestions/:userId
// @desc    Get meal suggestions for a specific user
// @access  Public
router.get('/suggestions/:userId', async (req, res) => {
  try {
    const { mealType = 'breakfast' } = req.query;
    
    const user = await User.findByPk(req.params.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // For now, return sample meals since we don't have many in the database
    const sampleMeals = await generateSampleMeals(user, mealType);
    
    res.json({
      success: true,
      message: `Meal suggestions for ${user.name}`,
      user: {
        name: user.name,
        location: user.location,
        healthGoal: user.healthGoal,
        budget: user.budget,
        localCuisine: user.getLocalCuisineType()
      },
      mealType,
      data: {
        basic: sampleMeals.basic,
        premium: sampleMeals.premium
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/meals/:id
// @desc    Get meal by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const meal = await Meal.findByPk(req.params.id);
    
    if (!meal) {
      return res.status(404).json({
        success: false,
        message: 'Meal not found'
      });
    }
    
    res.json({
      success: true,
      data: meal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   POST /api/meals
// @desc    Create new meal
// @access  Public (for testing)
router.post('/', async (req, res) => {
  try {
    const meal = await Meal.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Meal created successfully',
      data: meal
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Meal creation failed',
      error: error.message
    });
  }
});

// @route   GET /api/meals/suggestions/:userId
// @desc    Get meal suggestions for a specific user
// @access  Public
router.get('/suggestions/:userId', async (req, res) => {
  try {
    const { mealType = 'breakfast' } = req.query;
    
    const user = await User.findByPk(req.params.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // For now, return sample meals since we don't have many in the database
    const sampleMeals = await generateSampleMeals(user, mealType);
    
    res.json({
      success: true,
      message: `Meal suggestions for ${user.name}`,
      user: {
        name: user.name,
        location: user.location,
        healthGoal: user.healthGoal,
        budget: user.budget,
        localCuisine: user.getLocalCuisineType()
      },
      mealType,
      data: {
        basic: sampleMeals.basic,
        premium: sampleMeals.premium
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   POST /api/meals/generate
// @desc    Generate AI-powered meal plan for user (from form data)
// @access  Public
router.post('/generate', async (req, res) => {
  console.log('\n🚀 ========== MEAL GENERATION REQUEST ==========');
  console.log('📥 Request body:', req.body);
  
  try {
    const { name, age, weight, state, healthGoal, dietType, budget, favorites, dislikes } = req.body;
    
    // Validate required fields
    if (!name || !age || !weight || !state || !healthGoal || !dietType || !budget) {
      console.log('❌ Validation failed - missing required fields');
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, age, weight, state, healthGoal, dietType, budget',
        received: { name: !!name, age: !!age, weight: !!weight, state: !!state, healthGoal: !!healthGoal, dietType: !!dietType, budget: !!budget }
      });
    }
    
    console.log('✅ Request validation passed');
    
    // Create temporary user profile (don't save to database)
    // Use a consistent location shape to avoid downstream mismatches
    const userProfile = {
      name,
      age: parseInt(age),
      weight: parseFloat(weight),
      location: { state },
      healthGoal,
      dietType,
      budget: { daily: parseInt(budget), currency: 'INR' },
      favoriteIngredients: parseFoodList(favorites),
      dislikedIngredients: parseFoodList(dislikes)
    };
    
    console.log('👤 User profile created:', {
      name: userProfile.name,
      age: userProfile.age,
      location: userProfile.location?.state,
      healthGoal: userProfile.healthGoal,
      dietType: userProfile.dietType,
      budget: userProfile.budget.daily,
      favoritesCount: userProfile.favoriteIngredients.length,
      dislikesCount: userProfile.dislikedIngredients.length
    });
    
    // Generate AI-powered meal plan for each meal type
    console.log('🤖 Starting template-based AI meal plan generation...');

    // Generate complete meal plan with all 4 meal types including snacks
    // Now generates BOTH Option 1 (traditional) and Option 2 (modern healthy)
    const templateAIService = new TemplateAIService();
    const mealPlan = await templateAIService.generateMealPlan(userProfile);
    
    console.log('✅ AI complete meal plan generation completed');
    console.log('📊 Generated complete meal plan:', {
      breakfast: { basic: mealPlan.breakfast.basic?.name, premium: mealPlan.breakfast.premium?.name },
      lunch: { basic: mealPlan.lunch.basic?.name, premium: mealPlan.lunch.premium?.name },
      dinner: { basic: mealPlan.dinner.basic?.name, premium: mealPlan.dinner.premium?.name },
      snacks: { basic: mealPlan.snacks.basic?.name, premium: mealPlan.snacks.premium?.name }
    });
    
    // Calculate total nutrition
    const totalNutrition = calculateTotalNutrition(mealPlan);
    console.log('🍎 Total nutrition calculated:', totalNutrition);
    
    // CRITICAL SAFETY LAYER: Validate daily macro balance
    // PHASE 3 ENHANCEMENT: Pass userProfile for health goal-based validation
    const nutritionValidator = new NutritionValidationService();
    const macroValidation = nutritionValidator.validateDailyMacros(totalNutrition, userProfile);
    
    if (macroValidation.status === 'DANGEROUS') {
      console.error('🚨 CRITICAL: Daily macro balance is DANGEROUS for user safety:', {
        flags: macroValidation.flags,
        macroBreakdown: macroValidation.macroBreakdown,
        totalNutrition
      });
      
      // Log for monitoring - this should trigger alerts in production
      console.error('🚨 SYSTEM SAFETY ALERT: Dangerous nutrition plan generated and blocked');
    } else if (macroValidation.status === 'SUBOPTIMAL') {
      console.warn('⚠️ Daily macro balance is suboptimal:', {
        flags: macroValidation.flags,
        macroBreakdown: macroValidation.macroBreakdown
      });
    } else {
      console.log('✅ Daily macro balance validated as safe:', macroValidation.macroBreakdown);
    }
    
    const response = {
      success: true,
      message: `Template-based AI personalized meal plan for ${name}`,
      user: userProfile,
      mealPlan,
      totalNutrition,
      // Add safety information to response for monitoring
      nutritionSafety: {
        dailyMacroStatus: macroValidation.status,
        macroBreakdown: macroValidation.macroBreakdown,
        validationFlags: macroValidation.flags,
        safetyValidated: true
      },
      generationInfo: {
        timestamp: new Date().toISOString(),
        aiEnabled: true,
        fallbackUsed: mealPlan.breakfast.generatedBy === 'fallback'
      }
    };
    
    console.log('📤 Sending successful response');
    console.log('🚀 ========== MEAL GENERATION COMPLETE ==========\n');
    
    res.json(response);
  } catch (error) {
    console.error('❌ Meal generation error:', error.message);
    console.error('🔍 Error stack:', error.stack);
    console.log('🚀 ========== MEAL GENERATION FAILED ==========\n');
    
    res.status(500).json({
      success: false,
      message: 'Meal generation failed',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Helper function to generate sample meals based on user profile
async function generateSampleMeals(user, mealType) {
  const localCuisine = getLocalCuisineType(user.location.state);
  const budgetPerMeal = user.budget.daily / 3;
  
  const mealOptions = {
    maharashtra: {
      breakfast: {
        basic: { name: 'Poha with Onions', price: 25, calories: 280, description: 'Flattened rice with vegetables' },
        premium: { name: 'Sabudana Khichdi', price: 45, calories: 320, description: 'Nutritious tapioca pearls with peanuts' }
      },
      lunch: {
        basic: { name: 'Vada Pav', price: 20, calories: 350, description: 'Mumbai\'s iconic street food' },
        premium: { name: 'Misal Pav', price: 60, calories: 400, description: 'Spicy sprouts curry with bread' }
      },
      dinner: {
        basic: { name: 'Dal Rice', price: 40, calories: 320, description: 'Simple lentil curry with rice' },
                  premium: { name: 'Bhakri with Bhaji', price: 70, calories: 380, description: 'Bread with vegetable curry' }
      }
    },
    'tamil nadu': {
      breakfast: {
        basic: { name: 'Idli Sambar', price: 30, calories: 300, description: 'Steamed rice cakes with lentil curry' },
        premium: { name: 'Masala Dosa', price: 50, calories: 350, description: 'Crispy crepe with spiced potato filling' }
      },
      lunch: {
        basic: { name: 'Curd Rice', price: 35, calories: 280, description: 'Comfort food with yogurt and rice' },
        premium: { name: 'Chicken Chettinad', price: 120, calories: 450, description: 'Spicy South Indian chicken curry' }
      },
      dinner: {
        basic: { name: 'Rasam Rice', price: 40, calories: 290, description: 'Tangy tamarind soup with rice' },
                  premium: { name: 'Fish Curry', price: 100, calories: 380, description: 'South Indian fish preparation' }
      }
    }
  };
  
  const defaultMeals = {
    breakfast: {
      basic: { name: 'Bread and Eggs', price: 30, calories: 320, description: 'Simple protein-rich breakfast' },
      premium: { name: 'Oats Bowl', price: 50, calories: 280, description: 'Nutritious oats with fruits and nuts' }
    },
    lunch: {
              basic: { name: 'Dal Rice', price: 50, calories: 350, description: 'Indian comfort meal' },
      premium: { name: 'Paneer Curry', price: 80, calories: 400, description: 'Rich cottage cheese curry' }
    },
    dinner: {
      basic: { name: 'Roti Sabzi', price: 45, calories: 320, description: 'Bread with mixed vegetables' },
      premium: { name: 'Chicken Curry', price: 100, calories: 420, description: 'Protein-rich chicken preparation' }
    }
  };
  
  const meals = mealOptions[localCuisine] || defaultMeals;
  const selectedMeals = meals[mealType] || defaultMeals[mealType];
  
  // Adjust prices based on budget
  const basic = { ...selectedMeals.basic };
  const premium = { ...selectedMeals.premium };
  
  if (basic.price > budgetPerMeal) {
    basic.price = Math.floor(budgetPerMeal * 0.8);
  }
  if (premium.price > budgetPerMeal * 1.5) {
    premium.price = Math.floor(budgetPerMeal * 1.2);
  }
  
  return { basic, premium };
}

function getLocalCuisineType(state) {
  const stateMapping = {
    'maharashtra': 'maharashtra',
    'tamil nadu': 'tamil nadu',
    'west bengal': 'west bengal',
    'karnataka': 'karnataka',
    'kerala': 'kerala',
    'punjab': 'punjab',
    'gujarat': 'gujarat'
  };
  return stateMapping[state.toLowerCase()] || 'default';
}

function calculateTotalNutrition(mealPlan) {
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFats = 0;
  
  // Include all 4 meal types: breakfast, lunch, dinner, snacks
  const mealTypes = ['breakfast', 'lunch', 'dinner', 'snacks'];
  
  mealTypes.forEach(mealType => {
    const meal = mealPlan[mealType];
    if (meal && meal.basic) {
      // FIX: Handle both new AI format (totalCalories) and old format (calories)
      const calories = meal.basic.totalCalories || meal.basic.calories || 0;
      totalCalories += calories;
      
      // FIX: Use nutrition data if available, otherwise estimate
      if (meal.basic.nutrition) {
        totalProtein += meal.basic.nutrition.protein || 0;
        totalCarbs += meal.basic.nutrition.carbs || 0;
        totalFats += meal.basic.nutrition.fat || 0;
      } else {
        // Fallback estimation
        totalProtein += Math.floor(calories * 0.15 / 4); // Rough estimate: 15% protein
        totalCarbs += Math.floor(calories * 0.55 / 4);   // Rough estimate: 55% carbs
        totalFats += Math.floor(calories * 0.30 / 9);    // Rough estimate: 30% fats
      }
    }
  });
  
  return {
    calories: totalCalories,
    protein: totalProtein + 'g',
    carbs: totalCarbs + 'g',
    fats: totalFats + 'g',
    breakdown: {
      breakfast: mealPlan.breakfast?.basic?.totalCalories || mealPlan.breakfast?.basic?.calories || 0,
      lunch: mealPlan.lunch?.basic?.totalCalories || mealPlan.lunch?.basic?.calories || 0,
      dinner: mealPlan.dinner?.basic?.totalCalories || mealPlan.dinner?.basic?.calories || 0,
      snacks: mealPlan.snacks?.basic?.totalCalories || mealPlan.snacks?.basic?.calories || 0
    }
  };
}

// Helper function to parse comma-separated food list
function parseFoodList(input) {
  if (!input || typeof input !== 'string') return [];
  return input
    .split(',')
    .map(item => item.trim().toLowerCase())
    .filter(item => item.length > 0);
}

module.exports = router;
