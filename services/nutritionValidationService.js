/**
 * NUTRITION VALIDATION SERVICE
 * 
 * CRITICAL SAFETY LAYER - Prevents dangerous nutrition data from reaching users
 * 
 * This service validates nutrition data against known food science principles
 * and provides emergency fallbacks for common Indian foods.
 * 
 * Phase 1: Emergency Stabilization
 * - Validates impossible nutrition values (0g carbs for rice)
 * - Provides emergency nutrition database for top Indian foods
 * - Enforces daily macro balance limits
 * 
 * Priority: CRITICAL - System Safety
 */

class NutritionValidationService {
  constructor() {
    console.log('🛡️ Initializing Nutrition Validation Service (CRITICAL SAFETY LAYER)...');
    
    // Emergency nutrition database for common Indian foods that consistently fail
    this.emergencyNutritionDB = this.initializeEmergencyDatabase();
    
    // Validation configuration - customizable for different safety levels
    this.validationConfig = {
      // Macro limits per meal (grams)
      maxFatPerMeal: 80,
      maxProteinPerMeal: 60,
      maxCarbsPerMeal: 120,
      minCarbsForStaples: {
        rice: 20,
        roti: 15,
        chapati: 15,
        bread: 12,
        pasta: 18,
        quinoa: 16
      },
      // Daily macro limits (grams)
      dailyLimits: {
        maxFat: 80,
        maxProtein: 150,
        maxCarbs: 350,
        minCarbs: 120,
        minProtein: 50
      },
      // Macro percentage limits for daily totals
      macroPercentLimits: {
        minCarbPercent: 0.35, // 35% minimum carbs
        maxFatPercent: 0.40,  // 40% maximum fat
        minProteinPercent: 0.15 // 15% minimum protein
      }
    };
    
    console.log('✅ Nutrition Validation Service initialized with emergency safety protocols');
  }

  /**
   * EMERGENCY NUTRITION DATABASE
   * 
   * Manual nutrition mappings for top 20 Indian foods that consistently fail
   * These values are based on USDA and Indian food composition data
   */
  initializeEmergencyDatabase() {
    return new Map([
      // Rice dishes - CRITICAL: Rice cannot have 0g carbs
      ['rice', { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, source: 'emergency_db' }],
      ['basmati rice', { calories: 121, protein: 2.6, carbs: 25, fat: 0.4, fiber: 0.7, source: 'emergency_db' }],
      ['brown rice', { calories: 112, protein: 2.6, carbs: 23, fat: 0.9, fiber: 1.8, source: 'emergency_db' }],
      ['jeera rice', { calories: 140, protein: 2.8, carbs: 28, fat: 1.2, fiber: 0.5, source: 'emergency_db' }],
      ['biryani rice', { calories: 165, protein: 3.2, carbs: 30, fat: 3.5, fiber: 0.6, source: 'emergency_db' }],
      
      // Bread/Roti - CRITICAL: Bread cannot have <15g carbs
      ['roti', { calories: 71, protein: 2.7, carbs: 15.7, fat: 0.4, fiber: 2.7, source: 'emergency_db' }],
      ['chapati', { calories: 71, protein: 2.7, carbs: 15.7, fat: 0.4, fiber: 2.7, source: 'emergency_db' }],
      ['wheat roti', { calories: 71, protein: 2.7, carbs: 15.7, fat: 0.4, fiber: 2.7, source: 'emergency_db' }],
      ['naan', { calories: 262, protein: 9.1, carbs: 45.6, fat: 5.1, fiber: 2.7, source: 'emergency_db' }],
      ['paratha', { calories: 126, protein: 3.0, carbs: 18.0, fat: 4.9, fiber: 2.5, source: 'emergency_db' }],
      
      // Dal/Lentils - High protein, moderate carbs
      ['dal', { calories: 116, protein: 9.0, carbs: 20.1, fat: 0.4, fiber: 7.9, source: 'emergency_db' }],
      ['moong dal', { calories: 347, protein: 24.0, carbs: 59.0, fat: 1.2, fiber: 16.3, source: 'emergency_db' }],
      ['toor dal', { calories: 343, protein: 22.3, carbs: 62.2, fat: 1.5, fiber: 16.3, source: 'emergency_db' }],
      ['chana dal', { calories: 357, protein: 22.5, carbs: 57.2, fat: 5.3, fiber: 12.8, source: 'emergency_db' }],
      
      // Vegetables - Low calorie, moderate carbs
      ['sabzi', { calories: 35, protein: 2.0, carbs: 7.0, fat: 0.2, fiber: 3.0, source: 'emergency_db' }],
      ['aloo sabzi', { calories: 77, protein: 2.0, carbs: 17.5, fat: 0.1, fiber: 2.2, source: 'emergency_db' }],
      ['mixed vegetables', { calories: 35, protein: 2.0, carbs: 7.0, fat: 0.2, fiber: 3.0, source: 'emergency_db' }],
      
      // Common Indian dishes
      ['rajma', { calories: 140, protein: 8.7, carbs: 22.8, fat: 0.5, fiber: 6.4, source: 'emergency_db' }],
      ['chole', { calories: 164, protein: 8.9, carbs: 27.4, fat: 2.6, fiber: 7.6, source: 'emergency_db' }],
      ['paneer', { calories: 265, protein: 18.3, carbs: 1.2, fat: 20.8, fiber: 0, source: 'emergency_db' }]
    ]);
  }

  /**
   * VALIDATE NUTRITION DATA (CRITICAL SAFETY CHECK)
   * 
   * Validates nutrition data against food science principles
   * Returns validation result with flags for impossible values
   */
  validateNutritionData(nutritionData, foodItem) {
    const flags = [];
    const normalizedFoodName = foodItem.toLowerCase().trim();
    
    // CRITICAL: Check for impossible carb values in staple foods
    if (this.isStapleFood(normalizedFoodName)) {
      const expectedMinCarbs = this.getMinCarbsForStaple(normalizedFoodName);
      if (nutritionData.carbs < expectedMinCarbs) {
        flags.push(`CRITICAL: ${foodItem} with ${nutritionData.carbs}g carbs impossible (expected >${expectedMinCarbs}g)`);
      }
    }
    
    // CRITICAL: Check for dangerously high fat content
    if (nutritionData.fat > this.validationConfig.maxFatPerMeal) {
      flags.push(`CRITICAL: Dangerously high fat content: ${nutritionData.fat}g (max ${this.validationConfig.maxFatPerMeal}g per meal)`);
    }
    
    // CRITICAL: Check for impossible protein values
    if (nutritionData.protein > this.validationConfig.maxProteinPerMeal) {
      flags.push(`WARNING: Very high protein content: ${nutritionData.protein}g (max ${this.validationConfig.maxProteinPerMeal}g per meal)`);
    }
    
    // CRITICAL: Check for impossible carb values
    if (nutritionData.carbs > this.validationConfig.maxCarbsPerMeal) {
      flags.push(`WARNING: Very high carb content: ${nutritionData.carbs}g (max ${this.validationConfig.maxCarbsPerMeal}g per meal)`);
    }
    
    // CRITICAL: Check calorie consistency
    const calculatedCalories = (nutritionData.protein * 4) + (nutritionData.carbs * 4) + (nutritionData.fat * 9);
    const calorieDifference = Math.abs(calculatedCalories - nutritionData.calories);
    const calorieTolerancePercent = 0.3; // 30% tolerance
    
    if (calorieDifference > calculatedCalories * calorieTolerancePercent) {
      flags.push(`WARNING: Calorie mismatch: reported ${nutritionData.calories} vs calculated ${calculatedCalories}`);
    }
    
    // Return validation result
    return {
      status: flags.length > 0 ? 'VALIDATION_FAILED' : 'VALID',
      flags,
      requiresFallback: flags.some(flag => flag.includes('CRITICAL'))
    };
  }

  /**
   * GET EMERGENCY NUTRITION DATA
   * 
   * Returns emergency nutrition data for a food item if available
   */
  getEmergencyNutrition(foodItem) {
    const normalizedName = this.normalizeFoodName(foodItem);
    
    // Try exact match first
    if (this.emergencyNutritionDB.has(normalizedName)) {
      console.log(`🛡️ Using emergency nutrition data for: ${foodItem}`);
      return this.emergencyNutritionDB.get(normalizedName);
    }
    
    // Try partial matches for compound dishes
    for (const [key, nutrition] of this.emergencyNutritionDB) {
      if (normalizedName.includes(key) || key.includes(normalizedName)) {
        console.log(`🛡️ Using emergency nutrition data (partial match) for: ${foodItem} -> ${key}`);
        return nutrition;
      }
    }
    
    return null;
  }

  /**
   * VALIDATE AND CORRECT NUTRITION DATA (MAIN SAFETY METHOD)
   * 
   * Validates nutrition data and applies emergency corrections if needed
   */
  validateAndCorrectNutrition(nutritionData, foodItem) {
    // Step 1: Validate the nutrition data
    const validation = this.validateNutritionData(nutritionData, foodItem);
    
    if (validation.status === 'VALID') {
      return {
        nutrition: nutritionData,
        corrected: false,
        validationFlags: []
      };
    }
    
    console.log(`⚠️ Nutrition validation failed for ${foodItem}:`, validation.flags);
    
    // Step 2: Try to get emergency nutrition data
    if (validation.requiresFallback) {
      const emergencyNutrition = this.getEmergencyNutrition(foodItem);
      
      if (emergencyNutrition) {
        console.log(`🛡️ Applied emergency nutrition correction for: ${foodItem}`);
        return {
          nutrition: emergencyNutrition,
          corrected: true,
          validationFlags: validation.flags,
          correctionSource: 'emergency_database'
        };
      }
    }
    
    // Step 3: Apply intelligent corrections to the original data
    const correctedNutrition = this.applySafetyCorrections(nutritionData, foodItem, validation.flags);
    
    return {
      nutrition: correctedNutrition,
      corrected: true,
      validationFlags: validation.flags,
      correctionSource: 'intelligent_correction'
    };
  }

  /**
   * APPLY SAFETY CORRECTIONS
   * 
   * Applies intelligent corrections to nutrition data when emergency DB unavailable
   */
  applySafetyCorrections(nutritionData, foodItem, flags) {
    const corrected = { ...nutritionData };
    const normalizedFoodName = foodItem.toLowerCase().trim();
    
    // Fix impossible carb values for staple foods
    if (this.isStapleFood(normalizedFoodName)) {
      const expectedMinCarbs = this.getMinCarbsForStaple(normalizedFoodName);
      if (corrected.carbs < expectedMinCarbs) {
        console.log(`🛡️ Correcting carbs for ${foodItem}: ${corrected.carbs}g -> ${expectedMinCarbs}g`);
        corrected.carbs = expectedMinCarbs;
      }
    }
    
    // Cap dangerously high fat values
    if (corrected.fat > this.validationConfig.maxFatPerMeal) {
      console.log(`🛡️ Capping fat for ${foodItem}: ${corrected.fat}g -> ${this.validationConfig.maxFatPerMeal}g`);
      corrected.fat = this.validationConfig.maxFatPerMeal;
    }
    
    // Recalculate calories based on corrected macros
    const recalculatedCalories = (corrected.protein * 4) + (corrected.carbs * 4) + (corrected.fat * 9);
    corrected.calories = Math.round(recalculatedCalories);
    
    corrected.source = 'safety_corrected';
    return corrected;
  }

  /**
   * VALIDATE DAILY MACRO BALANCE (CRITICAL SAFETY CHECK)
   * 
   * Validates daily macro totals to prevent dangerous imbalances
   * PHASE 3 ENHANCEMENT: Robust macro calculation with edge case handling
   */
  validateDailyMacros(totalNutrition, userProfile = null) {
    const flags = [];
    
    // PHASE 3 IMPROVEMENT: Robust macro percentage calculation
    const macroPercentages = this.calculateMacroPercentages(totalNutrition);
    
    if (!macroPercentages.isValid) {
      flags.push('CRITICAL: Invalid nutrition data for macro calculation');
      return {
        status: 'DANGEROUS',
        flags,
        macroBreakdown: { carbPercent: 'N/A', fatPercent: 'N/A', proteinPercent: 'N/A' },
        calculationError: macroPercentages.error
      };
    }
    
    const { carbPercent, fatPercent, proteinPercent, totalCalories } = macroPercentages;
    
    // PHASE 3 IMPROVEMENT: Health goal-based macro validation
    const macroValidation = this.validateMacroBalance(
      { carbPercent, fatPercent, proteinPercent }, 
      userProfile?.healthGoal || 'maintain'
    );
    
    // Add macro balance warnings/errors
    flags.push(...macroValidation.flags);
    
    // Check absolute limits
    if (totalNutrition.fat > this.validationConfig.dailyLimits.maxFat) {
      flags.push(`CRITICAL: Daily fat exceeds safe limit (${totalNutrition.fat}g vs ${this.validationConfig.dailyLimits.maxFat}g)`);
    }
    
    if (totalNutrition.carbs < this.validationConfig.dailyLimits.minCarbs) {
      flags.push(`WARNING: Daily carbs below recommended minimum (${totalNutrition.carbs}g vs ${this.validationConfig.dailyLimits.minCarbs}g)`);
    }
    
    return {
      status: flags.some(f => f.includes('CRITICAL')) ? 'DANGEROUS' : 
              flags.length > 0 ? 'SUBOPTIMAL' : 'BALANCED',
      flags,
      macroBreakdown: {
        carbPercent: Math.round(carbPercent * 100) + '%',
        fatPercent: Math.round(fatPercent * 100) + '%',
        proteinPercent: Math.round(proteinPercent * 100) + '%'
      },
      totalCalories: Math.round(totalCalories),
      isBalanced: macroValidation.isBalanced,
      healthGoal: userProfile?.healthGoal || 'maintain'
    };
  }

  /**
   * PHASE 3 ENHANCEMENT: ROBUST MACRO CALCULATION
   * 
   * Calculates macro percentages with comprehensive edge case handling
   */
  calculateMacroPercentages(totalNutrition) {
    const { protein = 0, carbs = 0, fat = 0, calories = 0 } = totalNutrition;
    
    // Handle edge cases
    if (!calories || calories <= 0 || isNaN(calories)) {
      console.warn('🔢 Invalid calories for macro calculation:', calories);
      return {
        isValid: false,
        error: 'Invalid or zero calories',
        ...this.getDefaultMacros()
      };
    }
    
    // Check for negative values
    if (protein < 0 || carbs < 0 || fat < 0) {
      console.warn('🔢 Negative macro values detected:', { protein, carbs, fat });
      return {
        isValid: false,
        error: 'Negative macro values',
        ...this.getDefaultMacros()
      };
    }
    
    // Calculate calorie contributions
    const proteinCals = (protein || 0) * 4;
    const carbCals = (carbs || 0) * 4;
    const fatCals = (fat || 0) * 9;
    const totalMacroCals = proteinCals + carbCals + fatCals;
    
    // Handle case where macro calories don't match reported calories
    const calorieDiscrepancy = Math.abs(totalMacroCals - calories);
    const discrepancyPercent = calorieDiscrepancy / calories;
    
    let adjustedCalories = calories;
    let adjustmentRatio = 1;
    
    if (discrepancyPercent > 0.15) { // More than 15% discrepancy
      console.warn(`🔢 Macro-calorie mismatch: calculated ${totalMacroCals} vs reported ${calories} (${Math.round(discrepancyPercent * 100)}% difference)`);
      
      // Use calculated calories if they seem more reasonable
      if (totalMacroCals > 0) {
        adjustedCalories = totalMacroCals;
        adjustmentRatio = 1;
      } else {
        // Use proportional adjustment
        adjustmentRatio = calories / totalMacroCals;
      }
    }
    
    // Calculate percentages
    const carbPercent = carbCals / adjustedCalories;
    const fatPercent = fatCals / adjustedCalories;
    const proteinPercent = proteinCals / adjustedCalories;
    
    // Validate percentages sum to approximately 100%
    const totalPercent = carbPercent + fatPercent + proteinPercent;
    if (Math.abs(totalPercent - 1) > 0.1) {
      console.warn(`🔢 Macro percentages don't sum to 100%: ${Math.round(totalPercent * 100)}%`);
    }
    
    return {
      isValid: true,
      carbPercent,
      fatPercent,
      proteinPercent,
      totalCalories: adjustedCalories,
      adjustmentRatio,
      calorieDiscrepancy: Math.round(calorieDiscrepancy)
    };
  }
  
  /**
   * PHASE 3 ENHANCEMENT: HEALTH GOAL-BASED MACRO VALIDATION
   * 
   * Validates macro balance based on user's health goals
   */
  validateMacroBalance(macros, healthGoal) {
    const { carbPercent, fatPercent, proteinPercent } = macros;
    
    // Define ideal ranges based on health goals
    const idealRanges = {
      gain: { 
        protein: [0.20, 0.30], // 20-30% for muscle gain
        carbs: [0.40, 0.55],   // 40-55% for energy
        fat: [0.25, 0.35]      // 25-35% for hormone production
      },
      lose: { 
        protein: [0.25, 0.35], // 25-35% for satiety and muscle preservation
        carbs: [0.30, 0.45],   // 30-45% controlled carbs
        fat: [0.25, 0.40]      // 25-40% healthy fats
      },
      maintain: { 
        protein: [0.15, 0.25], // 15-25% general health
        carbs: [0.45, 0.65],   // 45-65% balanced
        fat: [0.20, 0.35]      // 20-35% standard
      }
    };
    
    const ranges = idealRanges[healthGoal] || idealRanges.maintain;
    const flags = [];
    let warningCount = 0;
    let criticalCount = 0;
    
    // Validate protein
    if (proteinPercent < ranges.protein[0]) {
      const severity = proteinPercent < ranges.protein[0] * 0.8 ? 'CRITICAL' : 'WARNING';
      flags.push(`${severity}: Low protein (${Math.round(proteinPercent * 100)}% vs ${Math.round(ranges.protein[0] * 100)}-${Math.round(ranges.protein[1] * 100)}% for ${healthGoal})`);
      if (severity === 'CRITICAL') criticalCount++; else warningCount++;
    } else if (proteinPercent > ranges.protein[1]) {
      flags.push(`WARNING: High protein (${Math.round(proteinPercent * 100)}% vs ${Math.round(ranges.protein[0] * 100)}-${Math.round(ranges.protein[1] * 100)}% for ${healthGoal})`);
      warningCount++;
    }
    
    // Validate carbs
    if (carbPercent < ranges.carbs[0]) {
      const severity = carbPercent < ranges.carbs[0] * 0.7 ? 'CRITICAL' : 'WARNING';
      flags.push(`${severity}: Low carbs (${Math.round(carbPercent * 100)}% vs ${Math.round(ranges.carbs[0] * 100)}-${Math.round(ranges.carbs[1] * 100)}% for ${healthGoal})`);
      if (severity === 'CRITICAL') criticalCount++; else warningCount++;
    } else if (carbPercent > ranges.carbs[1]) {
      flags.push(`WARNING: High carbs (${Math.round(carbPercent * 100)}% vs ${Math.round(ranges.carbs[0] * 100)}-${Math.round(ranges.carbs[1] * 100)}% for ${healthGoal})`);
      warningCount++;
    }
    
    // Validate fats
    if (fatPercent < ranges.fat[0]) {
      flags.push(`WARNING: Low fat (${Math.round(fatPercent * 100)}% vs ${Math.round(ranges.fat[0] * 100)}-${Math.round(ranges.fat[1] * 100)}% for ${healthGoal})`);
      warningCount++;
    } else if (fatPercent > ranges.fat[1]) {
      const severity = fatPercent > ranges.fat[1] * 1.3 ? 'CRITICAL' : 'WARNING';
      flags.push(`${severity}: High fat (${Math.round(fatPercent * 100)}% vs ${Math.round(ranges.fat[0] * 100)}-${Math.round(ranges.fat[1] * 100)}% for ${healthGoal})`);
      if (severity === 'CRITICAL') criticalCount++; else warningCount++;
    }
    
    return { 
      isBalanced: flags.length === 0, 
      flags,
      warningCount,
      criticalCount,
      healthGoal,
      idealRanges: {
        protein: `${Math.round(ranges.protein[0] * 100)}-${Math.round(ranges.protein[1] * 100)}%`,
        carbs: `${Math.round(ranges.carbs[0] * 100)}-${Math.round(ranges.carbs[1] * 100)}%`,
        fat: `${Math.round(ranges.fat[0] * 100)}-${Math.round(ranges.fat[1] * 100)}%`
      }
    };
  }
  
  /**
   * GET DEFAULT MACROS
   * 
   * Returns default macro percentages when calculation fails
   */
  getDefaultMacros() {
    return {
      carbPercent: 0.50,  // 50% carbs (safe default)
      fatPercent: 0.30,   // 30% fat (moderate)
      proteinPercent: 0.20, // 20% protein (adequate)
      totalCalories: 0
    };
  }

  /**
   * HELPER METHODS
   */
  
  isStapleFood(foodName) {
    const staples = ['rice', 'roti', 'chapati', 'bread', 'naan', 'paratha', 'pasta', 'quinoa'];
    return staples.some(staple => foodName.includes(staple));
  }
  
  getMinCarbsForStaple(foodName) {
    for (const [staple, minCarbs] of Object.entries(this.validationConfig.minCarbsForStaples)) {
      if (foodName.includes(staple)) {
        return minCarbs;
      }
    }
    return 15; // Default minimum for any staple
  }
  
  normalizeFoodName(name) {
    return name.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * GET VALIDATION STATISTICS
   * 
   * Returns statistics about validation performance for monitoring
   */
  getValidationStats() {
    return {
      emergencyDatabaseSize: this.emergencyNutritionDB.size,
      validationConfig: this.validationConfig,
      availableStaples: Object.keys(this.validationConfig.minCarbsForStaples)
    };
  }
}

module.exports = NutritionValidationService;
