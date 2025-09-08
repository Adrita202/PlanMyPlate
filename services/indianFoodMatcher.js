/**
 * INDIAN FOOD MATCHER SERVICE
 * 
 * Phase 2 Improvement: Advanced matching system for Indian dishes
 * 
 * Solves the problem of irrelevant matches like:
 * - "Koraishutir Kochuri" → "Egg in a pepper" (WRONG)
 * - "Aloor Dom" → "Pea potato sandwich" (WRONG)
 * 
 * Uses multi-level matching strategy:
 * 1. Exact match
 * 2. Ingredient-based matching  
 * 3. Category-based matching
 * 4. Regional cuisine matching
 * 5. Cooking method matching
 * 
 * Features:
 * - Comprehensive Indian food mappings
 * - Intelligent nutrition estimation for unknown dishes
 * - Regional cuisine awareness (Bengali, Punjabi, South Indian, etc.)
 * - Cooking method recognition (fried, curry, steamed, etc.)
 */

class IndianFoodMatcher {
  constructor() {
    console.log('🇮🇳 Initializing Indian Food Matcher Service...');
    
    // Initialize food mappings database
    this.indianFoodMappings = this.initializeIndianFoodMappings();
    
    // Initialize ingredient nutrition database
    this.ingredientNutrition = this.initializeIngredientNutrition();
    
    // Initialize base dish nutrition profiles
    this.baseDishNutrition = this.initializeBaseDishNutrition();
    
    // Initialize regional and cooking method mappings
    this.regionalMappings = this.initializeRegionalMappings();
    this.cookingMethodMappings = this.initializeCookingMethodMappings();
    
    // Matching statistics for monitoring
    this.matchingStats = {
      exactMatches: 0,
      ingredientMatches: 0,
      categoryMatches: 0,
      regionalMatches: 0,
      cookingMethodMatches: 0,
      estimatedNutrition: 0,
      failedMatches: 0
    };
    
    console.log(`✅ Indian Food Matcher initialized with ${this.indianFoodMappings.size} food mappings`);
  }

  /**
   * MAIN MATCHING METHOD
   * 
   * Multi-level matching strategy to find the best nutrition match
   * for Indian dishes with intelligent fallbacks
   */
  matchFood(searchTerm, options = {}) {
    const normalizedTerm = this.normalizeIndianFoodName(searchTerm);
    const matchingContext = {
      originalTerm: searchTerm,
      normalizedTerm,
      options,
      matchLevel: null,
      confidence: 0
    };
    
    console.log(`🔍 Matching Indian food: "${searchTerm}" -> "${normalizedTerm}"`);
    
    try {
      // Level 1: Exact match in Indian food database
      let match = this.exactMatch(normalizedTerm, matchingContext);
      if (match) {
        this.matchingStats.exactMatches++;
        return this.formatMatchResult(match, matchingContext, 'exact', 1.0);
      }
      
      // Level 2: Ingredient-based matching
      match = this.ingredientMatch(normalizedTerm, matchingContext);
      if (match) {
        this.matchingStats.ingredientMatches++;
        return this.formatMatchResult(match, matchingContext, 'ingredient', 0.8);
      }
      
      // Level 3: Category-based matching
      match = this.categoryMatch(normalizedTerm, matchingContext);
      if (match) {
        this.matchingStats.categoryMatches++;
        return this.formatMatchResult(match, matchingContext, 'category', 0.7);
      }
      
      // Level 4: Regional cuisine matching
      match = this.regionalMatch(normalizedTerm, matchingContext);
      if (match) {
        this.matchingStats.regionalMatches++;
        return this.formatMatchResult(match, matchingContext, 'regional', 0.6);
      }
      
      // Level 5: Cooking method matching
      match = this.cookingMethodMatch(normalizedTerm, matchingContext);
      if (match) {
        this.matchingStats.cookingMethodMatches++;
        return this.formatMatchResult(match, matchingContext, 'cooking_method', 0.5);
      }
      
      // Level 6: Intelligent nutrition estimation
      match = this.estimateNutritionForUnknownDish(normalizedTerm, matchingContext);
      if (match) {
        this.matchingStats.estimatedNutrition++;
        return this.formatMatchResult(match, matchingContext, 'estimated', 0.4);
      }
      
      // No match found
      console.log(`❌ No suitable match found for: ${searchTerm}`);
      this.matchingStats.failedMatches++;
      return null;
      
    } catch (error) {
      console.error(`❌ Error matching food "${searchTerm}":`, error.message);
      this.matchingStats.failedMatches++;
      return null;
    }
  }

  /**
   * LEVEL 1: EXACT MATCH
   * 
   * Direct lookup in Indian food mappings database
   */
  exactMatch(normalizedTerm, context) {
    if (this.indianFoodMappings.has(normalizedTerm)) {
      const mapping = this.indianFoodMappings.get(normalizedTerm);
      console.log(`✅ Exact match found: ${normalizedTerm} -> ${mapping.fallback}`);
      return mapping;
    }
    return null;
  }

  /**
   * LEVEL 2: INGREDIENT-BASED MATCHING
   * 
   * Matches based on primary ingredients in the dish name
   */
  ingredientMatch(normalizedTerm, context) {
    // Extract potential ingredients from dish name
    const detectedIngredients = this.extractIngredients(normalizedTerm);
    
    if (detectedIngredients.length === 0) return null;
    
    // Find dishes with similar ingredient profiles
    for (const [dishName, mapping] of this.indianFoodMappings) {
      const commonIngredients = mapping.ingredients.filter(ing => 
        detectedIngredients.includes(ing)
      );
      
      // If >50% ingredients match, consider it a good match
      if (commonIngredients.length >= Math.max(1, mapping.ingredients.length * 0.5)) {
        console.log(`🥘 Ingredient match found: ${normalizedTerm} -> ${dishName} (${commonIngredients.length} common ingredients)`);
        return mapping;
      }
    }
    
    return null;
  }

  /**
   * LEVEL 3: CATEGORY-BASED MATCHING
   * 
   * Matches based on dish category (curry, bread, rice, etc.)
   */
  categoryMatch(normalizedTerm, context) {
    const detectedCategory = this.detectDishCategory(normalizedTerm);
    
    if (!detectedCategory) return null;
    
    // Find a representative dish from the same category
    for (const [dishName, mapping] of this.indianFoodMappings) {
      if (mapping.category === detectedCategory) {
        console.log(`📂 Category match found: ${normalizedTerm} -> ${dishName} (category: ${detectedCategory})`);
        return mapping;
      }
    }
    
    return null;
  }

  /**
   * LEVEL 4: REGIONAL CUISINE MATCHING
   * 
   * Matches based on regional cooking styles
   */
  regionalMatch(normalizedTerm, context) {
    const detectedRegion = this.detectRegionalCuisine(normalizedTerm);
    
    if (!detectedRegion) return null;
    
    // Find dishes from the same region with similar characteristics
    for (const [dishName, mapping] of this.indianFoodMappings) {
      if (mapping.region === detectedRegion) {
        console.log(`🗺️ Regional match found: ${normalizedTerm} -> ${dishName} (region: ${detectedRegion})`);
        return mapping;
      }
    }
    
    return null;
  }

  /**
   * LEVEL 5: COOKING METHOD MATCHING
   * 
   * Matches based on cooking techniques (fried, curry, steamed, etc.)
   */
  cookingMethodMatch(normalizedTerm, context) {
    const detectedMethod = this.detectCookingMethod(normalizedTerm);
    
    if (!detectedMethod) return null;
    
    // Find dishes with similar cooking methods
    const methodMappings = this.cookingMethodMappings.get(detectedMethod);
    if (methodMappings && methodMappings.length > 0) {
      // Return the first suitable mapping
      const representative = methodMappings[0];
      console.log(`🍳 Cooking method match found: ${normalizedTerm} -> ${representative} (method: ${detectedMethod})`);
      
      // Get the mapping for the representative dish
      return this.indianFoodMappings.get(representative) || null;
    }
    
    return null;
  }

  /**
   * LEVEL 6: INTELLIGENT NUTRITION ESTIMATION
   * 
   * Estimates nutrition for completely unknown dishes based on detected components
   */
  estimateNutritionForUnknownDish(normalizedTerm, context) {
    try {
      // Detect base dish type and ingredients
      const baseDish = this.detectBaseDish(normalizedTerm);
      const ingredients = this.extractIngredients(normalizedTerm);
      
      if (!baseDish && ingredients.length === 0) return null;
      
      console.log(`🧮 Estimating nutrition for: ${normalizedTerm} (base: ${baseDish}, ingredients: ${ingredients.length})`);
      
      // Start with base dish nutrition
      let estimatedNutrition = baseDish ? 
        { ...this.baseDishNutrition.get(baseDish) } : 
        { calories: 100, protein: 3, carbs: 15, fat: 3, fiber: 2 }; // Default fallback
      
      // Add nutrition from detected ingredients
      for (const ingredient of ingredients) {
        const ingNutrition = this.ingredientNutrition.get(ingredient);
        if (ingNutrition) {
          estimatedNutrition = this.combineNutrition(estimatedNutrition, ingNutrition);
        }
      }
      
      // Create a synthetic mapping for this dish
      return {
        base: baseDish || 'unknown',
        ingredients,
        category: this.detectDishCategory(normalizedTerm) || 'mixed',
        region: this.detectRegionalCuisine(normalizedTerm) || 'indian',
        fallback: 'estimated_nutrition',
        estimatedNutrition,
        isEstimated: true
      };
      
    } catch (error) {
      console.error(`❌ Error estimating nutrition for ${normalizedTerm}:`, error.message);
      return null;
    }
  }

  /**
   * HELPER METHODS
   */
  
  // Normalize Indian food names for better matching
  normalizeIndianFoodName(name) {
    return name.toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove special characters
      .replace(/\s+/g, ' ') // Normalize spaces
      .trim()
      // Handle common spelling variations
      .replace(/kachori|kochuri/, 'kochuri')
      .replace(/aloo|alu/, 'aloo')
      .replace(/dal|daal/, 'dal')
      .replace(/sabji|sabzi/, 'sabzi');
  }
  
  // Extract ingredients from dish name
  extractIngredients(dishName) {
    const ingredients = [];
    const ingredientKeywords = {
      'aloo': 'potato',
      'paneer': 'paneer',
      'dal': 'lentils',
      'rice': 'rice',
      'chicken': 'chicken',
      'mutton': 'mutton',
      'fish': 'fish',
      'egg': 'egg',
      'korai': 'green_peas',
      'shuti': 'green_peas',
      'begun': 'eggplant',
      'tomato': 'tomato',
      'onion': 'onion'
    };
    
    for (const [keyword, ingredient] of Object.entries(ingredientKeywords)) {
      if (dishName.includes(keyword)) {
        ingredients.push(ingredient);
      }
    }
    
    return ingredients;
  }
  
  // Detect dish category
  detectDishCategory(dishName) {
    const categoryKeywords = {
      'curry': ['curry', 'dom', 'tarkari', 'sabzi'],
      'fried_bread': ['kochuri', 'puri', 'paratha'],
      'rice': ['rice', 'biryani', 'pulao'],
      'bread': ['roti', 'chapati', 'naan'],
      'sweet': ['mishti', 'sweet', 'laddu', 'rasgulla'],
      'snack': ['chop', 'cutlet', 'samosa']
    };
    
    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      if (keywords.some(keyword => dishName.includes(keyword))) {
        return category;
      }
    }
    
    return null;
  }
  
  // Detect regional cuisine
  detectRegionalCuisine(dishName) {
    const regionalKeywords = {
      'bengali': ['kochuri', 'dom', 'macher', 'shorshe'],
      'punjabi': ['makki', 'sarson', 'chole', 'rajma'],
      'south_indian': ['sambar', 'rasam', 'idli', 'dosa'],
      'gujarati': ['dhokla', 'thepla', 'undhiyu'],
      'maharashtrian': ['vada', 'pav', 'bhaji', 'misal']
    };
    
    for (const [region, keywords] of Object.entries(regionalKeywords)) {
      if (keywords.some(keyword => dishName.includes(keyword))) {
        return region;
      }
    }
    
    return null;
  }
  
  // Detect cooking method
  detectCookingMethod(dishName) {
    const methodKeywords = {
      'fried': ['fried', 'bhaja', 'kochuri', 'puri'],
      'curry': ['curry', 'dom', 'tarkari'],
      'steamed': ['steamed', 'bhapa'],
      'grilled': ['grilled', 'tandoor'],
      'boiled': ['boiled', 'seddho']
    };
    
    for (const [method, keywords] of Object.entries(methodKeywords)) {
      if (keywords.some(keyword => dishName.includes(keyword))) {
        return method;
      }
    }
    
    return null;
  }
  
  // Detect base dish type
  detectBaseDish(dishName) {
    const baseDishes = ['kochuri', 'curry', 'rice', 'roti', 'dal', 'sabzi'];
    
    for (const base of baseDishes) {
      if (dishName.includes(base)) {
        return base;
      }
    }
    
    return null;
  }
  
  // Combine nutrition values intelligently
  combineNutrition(base, addition, scaleFactor = 0.3) {
    return {
      calories: Math.round(base.calories + (addition.calories * scaleFactor)),
      protein: Math.round(base.protein + (addition.protein * scaleFactor)),
      carbs: Math.round(base.carbs + (addition.carbs * scaleFactor)),
      fat: Math.round(base.fat + (addition.fat * scaleFactor)),
      fiber: Math.round((base.fiber || 0) + ((addition.fiber || 0) * scaleFactor))
    };
  }
  
  // Format match result with metadata
  formatMatchResult(mapping, context, matchType, confidence) {
    return {
      ...mapping,
      matchMetadata: {
        originalTerm: context.originalTerm,
        matchType,
        confidence,
        timestamp: new Date().toISOString()
      }
    };
  }

  /**
   * INITIALIZATION METHODS
   */
  
  initializeIndianFoodMappings() {
    return new Map([
      // Bengali dishes
      ['koraishutir kochuri', {
        base: 'kochuri',
        ingredients: ['green_peas', 'flour', 'oil'],
        category: 'fried_bread',
        region: 'bengali',
        fallback: 'puri_with_peas',
        nutrition: { calories: 180, protein: 5, carbs: 22, fat: 8, fiber: 3 }
      }],
      ['aloor dom', {
        base: 'potato_curry',
        ingredients: ['potato', 'spices', 'oil', 'onion'],
        category: 'curry',
        region: 'bengali',
        fallback: 'aloo_sabzi',
        nutrition: { calories: 120, protein: 3, carbs: 18, fat: 4, fiber: 2 }
      }],
      ['macher jhol', {
        base: 'fish_curry',
        ingredients: ['fish', 'turmeric', 'oil', 'onion'],
        category: 'curry',
        region: 'bengali',
        fallback: 'fish_curry',
        nutrition: { calories: 150, protein: 20, carbs: 5, fat: 6, fiber: 1 }
      }],
      
      // Punjabi dishes
      ['chole bhature', {
        base: 'chickpea_curry_bread',
        ingredients: ['chickpeas', 'flour', 'oil', 'spices'],
        category: 'curry_bread',
        region: 'punjabi',
        fallback: 'chole_with_bread',
        nutrition: { calories: 350, protein: 12, carbs: 45, fat: 14, fiber: 8 }
      }],
      ['rajma chawal', {
        base: 'kidney_beans_rice',
        ingredients: ['kidney_beans', 'rice', 'spices', 'oil'],
        category: 'curry_rice',
        region: 'punjabi',
        fallback: 'rajma_with_rice',
        nutrition: { calories: 280, protein: 10, carbs: 48, fat: 5, fiber: 6 }
      }],
      
      // South Indian dishes
      ['sambar rice', {
        base: 'lentil_vegetable_rice',
        ingredients: ['toor_dal', 'vegetables', 'rice', 'spices'],
        category: 'rice',
        region: 'south_indian',
        fallback: 'dal_rice',
        nutrition: { calories: 220, protein: 8, carbs: 40, fat: 3, fiber: 5 }
      }],
      ['masala dosa', {
        base: 'fermented_crepe',
        ingredients: ['rice', 'urad_dal', 'potato', 'oil'],
        category: 'bread',
        region: 'south_indian',
        fallback: 'rice_crepe',
        nutrition: { calories: 200, protein: 6, carbs: 35, fat: 4, fiber: 2 }
      }],
      
      // Common dishes
      ['dal chawal', {
        base: 'lentils_rice',
        ingredients: ['lentils', 'rice', 'turmeric', 'oil'],
        category: 'rice',
        region: 'indian',
        fallback: 'dal_rice',
        nutrition: { calories: 250, protein: 9, carbs: 45, fat: 3, fiber: 4 }
      }],
      ['aloo sabzi', {
        base: 'potato_curry',
        ingredients: ['potato', 'spices', 'oil'],
        category: 'curry',
        region: 'indian',
        fallback: 'potato_curry',
        nutrition: { calories: 110, protein: 2, carbs: 16, fat: 4, fiber: 2 }
      }]
    ]);
  }
  
  initializeIngredientNutrition() {
    return new Map([
      ['potato', { calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2 }],
      ['green_peas', { calories: 81, protein: 5.4, carbs: 14.5, fat: 0.4, fiber: 5.7 }],
      ['paneer', { calories: 265, protein: 18.3, carbs: 1.2, fat: 20.8, fiber: 0 }],
      ['lentils', { calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9 }],
      ['rice', { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 }],
      ['chicken', { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 }],
      ['fish', { calories: 206, protein: 22, carbs: 0, fat: 12, fiber: 0 }],
      ['oil', { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0 }],
      ['flour', { calories: 364, protein: 10, carbs: 76, fat: 1, fiber: 2.7 }],
      ['onion', { calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7 }],
      ['spices', { calories: 5, protein: 0.2, carbs: 1, fat: 0.1, fiber: 0.5 }]
    ]);
  }
  
  initializeBaseDishNutrition() {
    return new Map([
      ['kochuri', { calories: 150, protein: 4, carbs: 20, fat: 7, fiber: 2 }],
      ['curry', { calories: 80, protein: 3, carbs: 8, fat: 5, fiber: 2 }],
      ['rice', { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 }],
      ['roti', { calories: 71, protein: 2.7, carbs: 15.7, fat: 0.4, fiber: 2.7 }],
      ['dal', { calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9 }],
      ['sabzi', { calories: 60, protein: 2, carbs: 10, fat: 2, fiber: 3 }]
    ]);
  }
  
  initializeRegionalMappings() {
    return new Map([
      ['bengali', ['koraishutir kochuri', 'aloor dom', 'macher jhol']],
      ['punjabi', ['chole bhature', 'rajma chawal']],
      ['south_indian', ['sambar rice', 'masala dosa']],
      ['indian', ['dal chawal', 'aloo sabzi']]
    ]);
  }
  
  initializeCookingMethodMappings() {
    return new Map([
      ['fried', ['koraishutir kochuri']],
      ['curry', ['aloor dom', 'macher jhol']],
      ['steamed', ['masala dosa']],
      ['boiled', ['dal chawal']]
    ]);
  }

  /**
   * MONITORING AND STATISTICS
   */
  
  getMatchingStats() {
    return {
      ...this.matchingStats,
      totalMappings: this.indianFoodMappings.size,
      successRate: ((this.matchingStats.exactMatches + 
                    this.matchingStats.ingredientMatches + 
                    this.matchingStats.categoryMatches + 
                    this.matchingStats.regionalMatches + 
                    this.matchingStats.cookingMethodMatches + 
                    this.matchingStats.estimatedNutrition) / 
                   (this.matchingStats.failedMatches + this.matchingStats.exactMatches + 
                    this.matchingStats.ingredientMatches + this.matchingStats.categoryMatches + 
                    this.matchingStats.regionalMatches + this.matchingStats.cookingMethodMatches + 
                    this.matchingStats.estimatedNutrition)) * 100 || 0
    };
  }
  
  resetStats() {
    this.matchingStats = {
      exactMatches: 0,
      ingredientMatches: 0,
      categoryMatches: 0,
      regionalMatches: 0,
      cookingMethodMatches: 0,
      estimatedNutrition: 0,
      failedMatches: 0
    };
  }
}

module.exports = IndianFoodMatcher;

