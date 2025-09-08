const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

// Define User model for PostgreSQL using Sequelize
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  
  // Personal Information
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
      notEmpty: true
    },
    set(value) {
      this.setDataValue('email', value.toLowerCase().trim());
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [6, 100]
    }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [1, 100]
    },
    set(value) {
      this.setDataValue('name', value.trim());
    }
  },
  
  // Physical Details
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 13,
      max: 120
    }
  },
  weight: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: {
      min: 20,
      max: 500
    }
  },
  height: {
    type: DataTypes.FLOAT,
    allowNull: true,
    validate: {
      min: 100,
      max: 250
    }
  },
  gender: {
    type: DataTypes.ENUM('male', 'female', 'other'),
    allowNull: true
  },
  
  // Health Goals
  healthGoal: {
    type: DataTypes.ENUM('maintain', 'lose', 'gain'),
    allowNull: false,
    field: 'health_goal' // Map camelCase to snake_case
  },
  activityLevel: {
    type: DataTypes.ENUM('sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extremely_active'),
    allowNull: true,
    defaultValue: 'moderately_active',
    field: 'activity_level' // Map camelCase to snake_case
  },
  
  // Location & Budget
  location: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: {},
    validate: {
      hasRequiredFields(value) {
        if (!value.state) {
          throw new Error('State is required in location');
        }
      }
    }
  },
  budget: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: { daily: 100, currency: 'INR' },
    validate: {
      hasValidBudget(value) {
        if (!value.daily || value.daily < 50) {
          throw new Error('Daily budget must be at least ₹50');
        }
      }
    }
  },
  
  // Dietary Preferences
  dietaryRestrictions: {
    type: DataTypes.JSON,
    defaultValue: [],
    field: 'dietary_restrictions' // Map camelCase to snake_case
    // ['vegetarian', 'vegan', 'gluten_free', 'dairy_free', 'nut_free', 'low_sodium', 'diabetic']
  },
  favoriteIngredients: {
    type: DataTypes.JSON,
    defaultValue: [],
    field: 'favorite_ingredients' // Map camelCase to snake_case
    // User's favorite foods parsed from input
  },
  allergies: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  dislikedIngredients: {
    type: DataTypes.JSON,
    defaultValue: [],
    field: 'disliked_ingredients' // Map camelCase to snake_case
    // Combined allergies and dislikes parsed from input
  },
  
  // App Settings
  preferences: {
    type: DataTypes.JSON,
    defaultValue: {
      emailNotifications: true,
      mealPlanFrequency: 'daily'
    }
  },
  
  // Calculated Values (stored for performance)
  bmr: {
    type: DataTypes.FLOAT,
    allowNull: true
  },
  dailyCalories: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'daily_calories' // Map camelCase to snake_case
  },
  
  // Timestamps
  lastMealPlanGenerated: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'last_meal_plan_generated' // Map camelCase to snake_case
  },
  emailVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'email_verified' // Map camelCase to snake_case
  }
}, {
  // Model options
  tableName: 'users',
  timestamps: true, // Adds createdAt and updatedAt
  
  // Hooks for password hashing and BMR calculation
  hooks: {
    beforeSave: async (user, options) => {
      // Hash password if it's being modified
      if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 12);
      }
      
      // Calculate BMR and daily calories if relevant fields changed
      if (user.changed('weight') || user.changed('height') || user.changed('age') || 
          user.changed('gender') || user.changed('activityLevel') || user.changed('healthGoal')) {
        
        if (user.weight && user.height && user.age && user.gender) {
          // Calculate BMR using Mifflin-St Jeor Equation
          if (user.gender === 'male') {
            user.bmr = (10 * user.weight) + (6.25 * user.height) - (5 * user.age) + 5;
          } else {
            user.bmr = (10 * user.weight) + (6.25 * user.height) - (5 * user.age) - 161;
          }
          
          // Calculate daily calories based on activity level
          const activityMultipliers = {
            sedentary: 1.2,
            lightly_active: 1.375,
            moderately_active: 1.55,
            very_active: 1.725,
            extremely_active: 1.9
          };
          
          let baseCalories = user.bmr * (activityMultipliers[user.activityLevel] || 1.55);
          
          // Adjust based on health goal
          if (user.healthGoal === 'lose') {
            baseCalories -= 500; // 500 calorie deficit for 1lb/week loss
          } else if (user.healthGoal === 'gain') {
            baseCalories += 500; // 500 calorie surplus for 1lb/week gain
          }
          
          user.dailyCalories = Math.round(baseCalories);
        }
      }
    }
  },
  
  indexes: [
    {
      unique: true,
      fields: ['email']
    },
    {
      fields: ['health_goal'] // Use actual database column name (snake_case)
    }
    // Note: JSON columns like 'location' need special indexing syntax in PostgreSQL
    // We'll add these manually if needed for performance
  ]
});

// Instance method to compare password
User.prototype.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Instance method to get user's local cuisine preferences
User.prototype.getLocalCuisineType = function() {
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
  
  return stateToRegion[this.location.state?.toLowerCase()] || 'indian';
};

// Instance method to parse and set favorite ingredients
User.prototype.setFavoriteIngredients = function(favoritesString) {
  if (!favoritesString || favoritesString.trim() === '') {
    this.favoriteIngredients = [];
    return;
  }
  
  // Parse comma-separated values and clean them
  const favorites = favoritesString
    .split(',')
    .map(item => item.trim().toLowerCase())
    .filter(item => item.length > 0);
  
  this.favoriteIngredients = favorites;
};

// Instance method to parse and set disliked ingredients
User.prototype.setDislikedIngredients = function(dislikesString) {
  if (!dislikesString || dislikesString.trim() === '') {
    this.dislikedIngredients = [];
    return;
  }
  
  // Parse comma-separated values and clean them
  const dislikes = dislikesString
    .split(',')
    .map(item => item.trim().toLowerCase())
    .filter(item => item.length > 0);
  
  this.dislikedIngredients = dislikes;
};

// Instance method to get age group for meal recommendations
User.prototype.getAgeGroup = function() {
  if (this.age < 13) return ['children'];
  if (this.age < 20) return ['teens', 'adults'];
  if (this.age < 60) return ['adults'];
  return ['adults', 'elderly'];
};

// Static method to create user from form data
User.createFromFormData = async function(formData) {
  const user = await User.create({
    name: formData.name,
    email: formData.email || `${formData.name.toLowerCase().replace(/\s+/g, '')}@temp.com`,
    password: formData.password || 'temppass123', // For demo purposes
    age: formData.age,
    weight: formData.weight,
    healthGoal: formData.healthGoal,
    location: {
      state: formData.state
    },
    budget: {
      daily: formData.budget,
      currency: 'INR'
    }
  });
  
  // Set favorites and dislikes
  user.setFavoriteIngredients(formData.favorites);
  user.setDislikedIngredients(formData.dislikes);
  
  await user.save();
  return user;
};

module.exports = User;