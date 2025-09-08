const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Define Meal model for PostgreSQL using Sequelize
const Meal = sequelize.define('Meal', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  
  // Basic Information
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [1, 200]
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [1, 500]
    }
  },
  
  // Meal Classification
  mealType: {
    type: DataTypes.ENUM('breakfast', 'lunch', 'dinner', 'snack'),
    allowNull: false,
    field: 'meal_type' // Map camelCase to snake_case
  },
  cuisineType: {
    type: DataTypes.ENUM(
      'north_indian', 'south_indian', 'maharashtrian', 'bengali', 
      'gujarati', 'rajasthani', 'punjabi', 'goan', 'odia', 
      'assamese', 'continental', 'chinese', 'italian', 'indian'
    ),
    allowNull: false,
    field: 'cuisine_type' // Map camelCase to snake_case
  },
  
  // Regional Information
  availableStates: {
    type: DataTypes.JSON, // Array of states where this meal is popular
    defaultValue: [],
    field: 'available_states' // Map camelCase to snake_case
  },
  availableCities: {
    type: DataTypes.JSON, // Array of cities where it's common
    defaultValue: [],
    field: 'available_cities' // Map camelCase to snake_case
  },
  
  // Meal Tier (Basic vs Premium)
  tier: {
    type: DataTypes.ENUM('basic', 'premium'),
    allowNull: false,
    defaultValue: 'basic'
  },
  
  // Recipe Details
  ingredients: {
    type: DataTypes.JSON, // Array of ingredient objects
    allowNull: false,
    defaultValue: []
    // Structure: [{ name: "potato", quantity: "2 medium", category: "vegetable", isOptional: false }]
  },
  instructions: {
    type: DataTypes.JSON, // Array of instruction objects
    allowNull: false,
    defaultValue: []
    // Structure: [{ step: 1, description: "Boil potatoes", duration: "10 minutes" }]
  },
  
  // Nutrition Information (stored as JSON for flexibility)
  nutrition: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
      sodium: 0,
      cholesterol: 0,
      vitamins: {
        vitaminA: 0,
        vitaminC: 0,
        vitaminD: 0,
        vitaminE: 0
      },
      minerals: {
        calcium: 0,
        iron: 0,
        magnesium: 0,
        potassium: 0
      }
    }
  },
  
  // Cost Information
  estimatedCost: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: { min: 0, max: 0, currency: 'INR' },
    field: 'estimated_cost' // Map camelCase to snake_case
  },
  
  // Preparation Details
  prepTime: {
    type: DataTypes.INTEGER, // in minutes
    allowNull: false,
    defaultValue: 0,
    field: 'prep_time' // Map camelCase to snake_case
  },
  cookTime: {
    type: DataTypes.INTEGER, // in minutes
    allowNull: false,
    defaultValue: 0,
    field: 'cook_time' // Map camelCase to snake_case
  },
  totalTime: {
    type: DataTypes.VIRTUAL, // Calculated field
    get() {
      return this.prepTime + this.cookTime;
    }
  },
  difficulty: {
    type: DataTypes.ENUM('easy', 'medium', 'hard'),
    defaultValue: 'easy'
  },
  servings: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    validate: {
      min: 1,
      max: 10
    }
  },
  
  // Dietary Information
  dietaryTags: {
    type: DataTypes.JSON, // Array of dietary tags
    defaultValue: [],
    field: 'dietary_tags' // Map camelCase to snake_case
    // ['vegetarian', 'vegan', 'gluten_free', 'dairy_free', 'nut_free', 'low_sodium', 'high_protein', 'low_carb', 'keto']
  },
  allergens: {
    type: DataTypes.JSON, // Array of allergens
    defaultValue: []
  },
  
  // Age Appropriateness
  ageGroups: {
    type: DataTypes.JSON, // Array of suitable age groups
    defaultValue: ['adults'],
    field: 'age_groups' // Map camelCase to snake_case
    // ['children', 'teens', 'adults', 'elderly']
  },
  
  // Health Goals Suitability
  healthGoals: {
    type: DataTypes.JSON, // Array of health goals this meal supports
    defaultValue: ['maintain'],
    field: 'health_goals' // Map camelCase to snake_case
    // ['maintain', 'lose', 'gain']
  },
  
  // Availability & Seasonality
  availability: {
    type: DataTypes.JSON,
    defaultValue: {
      seasonal: false,
      months: [], // Available months (1-12)
      commonIngredients: true
    }
  },
  
  // Ratings & Reviews
  rating: {
    type: DataTypes.JSON,
    defaultValue: {
      average: 0,
      count: 0
    }
  },
  
  // Alternative Options
  alternatives: {
    type: DataTypes.JSON, // Array of alternative meal IDs with reasons
    defaultValue: []
    // [{ mealId: "uuid", reason: "Lower cost" }]
  },
  
  // Meta Information
  source: {
    type: DataTypes.STRING,
    allowNull: true
  },
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'is_verified' // Map camelCase to snake_case
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_active' // Map camelCase to snake_case
  },
  
  // AI Generated Content
  aiGenerated: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'ai_generated' // Map camelCase to snake_case
  },
  aiPrompt: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'ai_prompt' // Map camelCase to snake_case
  }
}, {
  // Model options
  tableName: 'meals',
  timestamps: true, // Adds createdAt and updatedAt
  indexes: [
    {
      fields: ['cuisine_type', 'meal_type'] // Use actual database column names (snake_case)
    },
    {
      fields: ['tier']
    },
    {
      fields: ['is_active'] // Use actual database column name (snake_case)
    }
    // Note: Complex JSON indexes will be added manually if needed for performance
  ]
});

// Static methods for finding meals by user preferences
Meal.findByUserPreferences = async function(user, mealType, options = {}) {
  const { Op } = require('sequelize');
  
  // Build query conditions
  const whereConditions = {
    mealType: mealType,
    isActive: true,
    // Budget filter - meal cost should be within 1/3 of daily budget
    [Op.and]: [
      sequelize.literal(`(estimated_cost->>'min')::integer <= ${user.budget.daily / 3}`)
    ]
  };
  
  // Add cuisine preference based on location
  const cuisineType = this.getLocalCuisineType(user.location.state);
  if (cuisineType !== 'indian') {
    whereConditions[Op.or] = [
      { cuisineType: cuisineType },
      { cuisineType: 'indian' }
    ];
  }
  
  // Add dietary restrictions filter
  if (user.dietaryRestrictions && user.dietaryRestrictions.length > 0) {
    whereConditions[Op.and].push(
      sequelize.literal(`dietary_tags::jsonb ?| array['${user.dietaryRestrictions.join("','")}']`)
    );
  }
  
  // Add age group filter (PostgreSQL JSON contains check)
  const ageGroup = this.getAgeGroup(user.age);
  whereConditions[Op.and].push(
    sequelize.literal(`age_groups::jsonb ?| array['${ageGroup.join("','")}']`)
  );
  
  // Add health goal filter (PostgreSQL JSON contains check)
  whereConditions[Op.and].push(
    sequelize.literal(`health_goals::jsonb ? '${user.healthGoal}'`)
  );
  
  return await this.findAll({
    where: whereConditions,
    limit: options.limit || 10,
    order: [['rating', 'DESC']]
  });
};

// Static method to get local cuisine type based on state
Meal.getLocalCuisineType = function(state) {
  // Guard: handle undefined/null/empty states gracefully
  if (!state || typeof state !== 'string') {
    return 'indian';
  }
  const stateToRegion = {
    'maharashtra': 'maharashtrian',
    'tamil nadu': 'south_indian',
    'karnataka': 'south_indian',
    'kerala': 'south_indian',
    'andhra pradesh': 'south_indian',
    'west bengal': 'bengali',
    'punjab': 'punjabi',
    'haryana': 'north_indian',
    'delhi': 'north_indian',
    'uttar pradesh': 'north_indian',
    'rajasthan': 'rajasthani',
    'gujarat': 'gujarati',
    'odisha': 'odia',
    'assam': 'assamese',
    'goa': 'goan'
  };
  
  return stateToRegion[state.toLowerCase()] || 'indian';
};

// Static method to get age group
Meal.getAgeGroup = function(age) {
  if (age < 13) return ['children'];
  if (age < 20) return ['teens', 'adults'];
  if (age < 60) return ['adults'];
  return ['adults', 'elderly'];
};

// Instance method to check if meal is suitable for user
Meal.prototype.isSuitableForUser = function(user) {
  // Check budget
  const mealBudget = this.estimatedCost.max;
  const userMealBudget = user.budget.daily / 3; // Rough estimate per meal
  if (mealBudget > userMealBudget) return false;
  
  // Check dietary restrictions
  if (user.dislikedIngredients && user.dislikedIngredients.length > 0) {
    const mealIngredients = this.ingredients.map(ing => ing.name.toLowerCase());
    const hasDislikedIngredient = user.dislikedIngredients.some(disliked => 
      mealIngredients.some(ingredient => ingredient.includes(disliked.toLowerCase()))
    );
    if (hasDislikedIngredient) return false;
  }
  
  // Check age appropriateness
  const userAgeGroup = Meal.getAgeGroup(user.age);
  const hasAgeMatch = this.ageGroups.some(group => userAgeGroup.includes(group));
  if (!hasAgeMatch) return false;
  
  return true;
};

module.exports = Meal;