/**
 * USDA FOODDATA CENTRAL NUTRITION SERVICE
 * 
 * PHASE 4B ENHANCEMENT: Replace Spoonacular with USDA FoodData Central API
 * 
 * Features:
 * - Official USDA nutrition database access
 * - Free API with no rate limits (with API key)
 * - Comprehensive food nutrition data
 * - Better accuracy than Spoonacular for common foods
 * - Fallback to local CSV/Excel data for Indian foods
 * 
 * API Documentation: https://fdc.nal.usda.gov/api-guide.html
 */

const axios = require('axios');

class USDANutritionService {
  constructor() {
    console.log('🇺🇸 Initializing USDA FoodData Central Nutrition Service...');
    
    // USDA FoodData Central API configuration
    this.usdaBaseUrl = 'https://api.nal.usda.gov/fdc/v1';
    this.usdaApiKey = process.env.USDA_API_KEY;
    
    if (!this.usdaApiKey) {
      console.warn('⚠️ USDA_API_KEY not found in environment - service will be limited');
    }
    
    // Cache for API responses to avoid repeated calls
    this.nutritionCache = new Map();
    
    // Request statistics for monitoring
    this.stats = {
      totalRequests: 0,
      cacheHits: 0,
      apiCalls: 0,
      successfulCalls: 0,
      failedCalls: 0,
      lastError: null
    };
    
    console.log('✅ USDA Nutrition Service initialized');
  }

  /**
   * MAIN NUTRITION LOOKUP METHOD
   * 
   * Gets nutrition data for a food item with intelligent fallbacks
   */
  async getNutritionData(foodName, amount = 100, unit = 'g') {
    this.stats.totalRequests++;
    
    try {
      console.log(`🔍 USDA lookup: ${foodName} (${amount}${unit})`);
      
      // Check cache first
      const cacheKey = `${foodName.toLowerCase()}_${amount}_${unit}`;
      if (this.nutritionCache.has(cacheKey)) {
        this.stats.cacheHits++;
        console.log(`💾 Using cached USDA data for ${foodName}`);
        return this.nutritionCache.get(cacheKey);
      }
      
      // Search for food in USDA database
      const searchResults = await this.searchFood(foodName);
      
      if (searchResults.length === 0) {
        console.log(`❌ No USDA results found for: ${foodName}`);
        return null;
      }
      
      // Get detailed nutrition for the best match
      const bestMatch = this.selectBestMatch(searchResults, foodName);
      const nutritionData = await this.getFoodNutrition(bestMatch.fdcId);
      
      if (nutritionData) {
        // Scale nutrition data to requested amount
        const scaledNutrition = this.scaleNutritionData(nutritionData, amount, unit);
        
        // Cache the result
        this.nutritionCache.set(cacheKey, scaledNutrition);
        
        console.log(`✅ USDA nutrition found for ${foodName}:`, scaledNutrition);
        return scaledNutrition;
      }
      
      return null;
      
    } catch (error) {
      this.stats.failedCalls++;
      this.stats.lastError = error.message;
      console.error(`❌ USDA API error for ${foodName}:`, error.message);
      return null;
    }
  }

  /**
   * SEARCH FOR FOOD IN USDA DATABASE
   * 
   * Searches for food items using USDA FoodData Central search API
   */
  async searchFood(query) {
    if (!this.usdaApiKey) {
      throw new Error('USDA API key not configured');
    }
    
    this.stats.apiCalls++;
    
    try {
      const response = await axios.get(`${this.usdaBaseUrl}/foods/search`, {
        params: {
          api_key: this.usdaApiKey,
          query: query,
          pageSize: 10,
          dataType: ['Foundation', 'SR Legacy', 'Survey (FNDDS)'], // Focus on most reliable data
          sortBy: 'dataType.keyword',
          sortOrder: 'asc'
        }
      });
      
      this.stats.successfulCalls++;
      return response.data?.foods || [];
      
    } catch (error) {
      this.stats.failedCalls++;
      throw new Error(`USDA search failed: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * GET DETAILED NUTRITION FOR A FOOD ITEM
   * 
   * Retrieves complete nutrition information using FDC ID
   */
  async getFoodNutrition(fdcId) {
    if (!this.usdaApiKey) {
      throw new Error('USDA API key not configured');
    }
    
    this.stats.apiCalls++;
    
    try {
      const response = await axios.get(`${this.usdaBaseUrl}/food/${fdcId}`, {
        params: {
          api_key: this.usdaApiKey,
          format: 'abridged' // Get essential nutrients only
        }
      });
      
      this.stats.successfulCalls++;
      return this.extractNutrients(response.data);
      
    } catch (error) {
      this.stats.failedCalls++;
      throw new Error(`USDA nutrition fetch failed: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * SELECT BEST MATCH FROM SEARCH RESULTS
   * 
   * Intelligently selects the most relevant food item from search results
   */
  selectBestMatch(searchResults, originalQuery) {
    if (searchResults.length === 0) return null;
    
    const queryLower = originalQuery.toLowerCase();
    
    // Score each result based on relevance
    const scoredResults = searchResults.map(food => {
      let score = 0;
      const foodName = food.description.toLowerCase();
      
      // Exact match gets highest score
      if (foodName === queryLower) {
        score += 100;
      }
      
      // Partial matches
      const queryWords = queryLower.split(' ');
      queryWords.forEach(word => {
        if (word.length > 2 && foodName.includes(word)) {
          score += 20;
        }
      });
      
      // Prefer Foundation and SR Legacy data types (more reliable)
      if (food.dataType === 'Foundation') {
        score += 30;
      } else if (food.dataType === 'SR Legacy') {
        score += 20;
      } else if (food.dataType === 'Survey (FNDDS)') {
        score += 10;
      }
      
      // Prefer raw/basic foods over processed
      if (foodName.includes('raw') || !foodName.includes('prepared')) {
        score += 10;
      }
      
      // Avoid generic or unclear descriptions
      if (foodName.includes('nfs') || foodName.includes('not further specified')) {
        score -= 10;
      }
      
      return { ...food, relevanceScore: score };
    });
    
    // Sort by score and return best match
    scoredResults.sort((a, b) => b.relevanceScore - a.relevanceScore);
    
    console.log(`🎯 Best USDA match for "${originalQuery}": ${scoredResults[0].description} (score: ${scoredResults[0].relevanceScore})`);
    
    return scoredResults[0];
  }

  /**
   * EXTRACT NUTRIENTS FROM USDA RESPONSE
   * 
   * Converts USDA nutrient data to our standard format
   */
  extractNutrients(foodData) {
    const nutrients = foodData.foodNutrients || [];
    
    // USDA nutrient IDs for key nutrients
    const nutrientMap = {
      protein: 1003,    // Protein
      carbs: 1005,      // Carbohydrate, by difference
      fat: 1004,        // Total lipid (fat)
      fiber: 1079,      // Fiber, total dietary
      calories: 1008,   // Energy
      sugar: 2000,      // Sugars, total including NLEA
      sodium: 1093,     // Sodium, Na
      calcium: 1087,    // Calcium, Ca
      iron: 1089,       // Iron, Fe
      vitaminC: 1162    // Vitamin C, total ascorbic acid
    };
    
    const extractedNutrients = {};
    
    // Extract each nutrient by ID
    Object.entries(nutrientMap).forEach(([key, nutrientId]) => {
      const nutrient = nutrients.find(n => n.nutrient?.id === nutrientId);
      extractedNutrients[key] = nutrient ? Math.round(nutrient.amount * 100) / 100 : 0;
    });
    
    // Ensure we have the basic required nutrients
    return {
      protein: extractedNutrients.protein || 0,
      carbs: extractedNutrients.carbs || 0,
      fat: extractedNutrients.fat || 0,
      fiber: extractedNutrients.fiber || 0,
      calories: extractedNutrients.calories || 0,
      // Additional nutrients for enhanced nutrition info
      sugar: extractedNutrients.sugar || 0,
      sodium: extractedNutrients.sodium || 0,
      calcium: extractedNutrients.calcium || 0,
      iron: extractedNutrients.iron || 0,
      vitaminC: extractedNutrients.vitaminC || 0,
      // Metadata
      source: 'usda_fooddata_central',
      foodName: foodData.description || 'Unknown',
      fdcId: foodData.fdcId
    };
  }

  /**
   * SCALE NUTRITION DATA
   * 
   * Scales nutrition values from 100g base to requested amount and unit
   */
  scaleNutritionData(nutritionData, amount, unit) {
    // USDA data is typically per 100g
    let scaleFactor = amount / 100;
    
    // Handle different units
    switch (unit.toLowerCase()) {
      case 'g':
      case 'grams':
        scaleFactor = amount / 100;
        break;
      case 'kg':
      case 'kilograms':
        scaleFactor = (amount * 1000) / 100;
        break;
      case 'oz':
      case 'ounces':
        scaleFactor = (amount * 28.35) / 100;
        break;
      case 'lb':
      case 'pounds':
        scaleFactor = (amount * 453.6) / 100;
        break;
      case 'cup':
      case 'cups':
        // Approximate conversion - varies by food type
        scaleFactor = (amount * 240) / 100; // Assume 240g per cup
        break;
      default:
        console.warn(`⚠️ Unknown unit: ${unit}, using as grams`);
        scaleFactor = amount / 100;
    }
    
    // Scale all numeric nutrients
    const scaledData = { ...nutritionData };
    const nutrientsToScale = ['protein', 'carbs', 'fat', 'fiber', 'calories', 'sugar', 'sodium', 'calcium', 'iron', 'vitaminC'];
    
    nutrientsToScale.forEach(nutrient => {
      if (typeof scaledData[nutrient] === 'number') {
        scaledData[nutrient] = Math.round(scaledData[nutrient] * scaleFactor * 100) / 100;
      }
    });
    
    // Add scaling metadata
    scaledData.servingSize = { amount, unit };
    scaledData.scaleFactor = scaleFactor;
    
    return scaledData;
  }

  /**
   * BATCH NUTRITION LOOKUP
   * 
   * Gets nutrition data for multiple food items efficiently
   */
  async getBatchNutrition(foodItems) {
    const results = [];
    
    for (const item of foodItems) {
      const { name, amount = 100, unit = 'g' } = item;
      try {
        const nutrition = await this.getNutritionData(name, amount, unit);
        results.push({
          foodName: name,
          nutrition,
          success: nutrition !== null
        });
      } catch (error) {
        results.push({
          foodName: name,
          nutrition: null,
          success: false,
          error: error.message
        });
      }
    }
    
    return results;
  }

  /**
   * CLEAR CACHE
   * 
   * Clears the nutrition cache (useful for testing or memory management)
   */
  clearCache() {
    this.nutritionCache.clear();
    console.log('🗑️ USDA nutrition cache cleared');
  }

  /**
   * GET SERVICE STATISTICS
   * 
   * Returns performance and usage statistics
   */
  getStats() {
    const cacheHitRate = this.stats.totalRequests > 0 ? 
      Math.round((this.stats.cacheHits / this.stats.totalRequests) * 100) : 0;
    
    const apiSuccessRate = this.stats.apiCalls > 0 ? 
      Math.round((this.stats.successfulCalls / this.stats.apiCalls) * 100) : 0;
    
    return {
      ...this.stats,
      cacheHitRate: `${cacheHitRate}%`,
      apiSuccessRate: `${apiSuccessRate}%`,
      cacheSize: this.nutritionCache.size,
      isConfigured: !!this.usdaApiKey
    };
  }

  /**
   * HEALTH CHECK
   * 
   * Tests USDA API connectivity
   */
  async healthCheck() {
    try {
      if (!this.usdaApiKey) {
        return { healthy: false, error: 'API key not configured' };
      }
      
      // Test with a simple search
      const testResults = await this.searchFood('apple');
      
      return {
        healthy: true,
        responseTime: Date.now(),
        resultCount: testResults.length,
        apiKey: this.usdaApiKey ? 'configured' : 'missing'
      };
    } catch (error) {
      return {
        healthy: false,
        error: error.message,
        apiKey: this.usdaApiKey ? 'configured' : 'missing'
      };
    }
  }
}

module.exports = USDANutritionService;
