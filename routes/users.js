const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   GET /api/users
// @desc    Get all users
// @access  Public (for testing)
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] } // Don't return passwords
    });
    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Public (for testing)
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] }
    });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   POST /api/users
// @desc    Create new user from form data
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, age, weight, state, healthGoal, budget, favorites, dislikes } = req.body;
    
    // Validate required fields
    if (!name || !age || !weight || !state || !healthGoal || !budget) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, age, weight, state, healthGoal, budget'
      });
    }
    
    // Create user using the form data method
    const formData = {
      name,
      age: parseInt(age),
      weight: parseFloat(weight),
      state,
      healthGoal,
      budget: parseInt(budget),
      favorites: favorites || '',
      dislikes: dislikes || ''
    };
    
    const user = await User.createFromFormData(formData);
    
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        id: user.id,
        name: user.name,
        age: user.age,
        weight: user.weight,
        location: user.location,
        healthGoal: user.healthGoal,
        budget: user.budget,
        bmr: user.bmr,
        dailyCalories: user.dailyCalories,
        favoriteIngredients: user.favoriteIngredients,
        dislikedIngredients: user.dislikedIngredients,
        localCuisineType: user.getLocalCuisineType(),
        ageGroup: user.getAgeGroup()
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'User creation failed',
      error: error.message
    });
  }
});

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Public (for testing)
router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    const { name, age, weight, state, healthGoal, budget, favorites, dislikes } = req.body;
    
    // Update basic fields
    if (name) user.name = name;
    if (age) user.age = parseInt(age);
    if (weight) user.weight = parseFloat(weight);
    if (state) user.location = { ...user.location, state };
    if (healthGoal) user.healthGoal = healthGoal;
    if (budget) user.budget = { ...user.budget, daily: parseInt(budget) };
    
    // Update favorites and dislikes
    if (favorites !== undefined) user.setFavoriteIngredients(favorites);
    if (dislikes !== undefined) user.setDislikedIngredients(dislikes);
    
    await user.save();
    
    res.json({
      success: true,
      message: 'User updated successfully',
      data: {
        id: user.id,
        name: user.name,
        age: user.age,
        weight: user.weight,
        location: user.location,
        healthGoal: user.healthGoal,
        budget: user.budget,
        bmr: user.bmr,
        dailyCalories: user.dailyCalories,
        favoriteIngredients: user.favoriteIngredients,
        dislikedIngredients: user.dislikedIngredients
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'User update failed',
      error: error.message
    });
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Public (for testing)
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    await user.destroy();
    
    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

module.exports = router;
