const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');
const IndianFoodMatcher = require('./indianFoodMatcher');

/**
 * CSV NUTRITION SERVICE
 * 
 * This service reads the Indian food nutrition CSV file and provides
 * nutrition data as a fallback when Spoonacular API fails.
 * 
 * Priority: Spoonacular API → CSV Dataset → Hardcoded Fallback
 */
class CsvNutritionService {
  constructor() {
    console.log('📊 Initializing CSV Nutrition Service...');
    
    // Dataset discovery (supports file name variants without code changes)
    const dataDir = path.join(__dirname, '../data');
    this.primaryDataPath = this.findExistingFile([
      'Anuvaad_INDB_2024.11.xlsx',
      'anuvaad_INDB_2024.xlsx', 
      'anuvaad_indb_2024.csv',
      'anuvaad.csv',
      'INDB_2024.csv'
    ], dataDir);

    // Secondary datasets (will be joined into the primary)
    this.secondaryCsvPaths = [
      this.findExistingFile(['Indian_Food_Nutrition_Processed.csv'], dataDir),
      this.findExistingFile(['indian_rda_based_diet_recommendation_system.csv', 'indian_rda_based_diet_recommendation.csv'], dataDir)
    ].filter(Boolean);

    // Cache for processed nutrition data
    this.nutritionCache = new Map();
    
    // Initialize Indian Food Matcher for improved matching (Phase 2 improvement)
    this.indianFoodMatcher = new IndianFoodMatcher();
    
    // Initialize as empty, will be loaded async
    this.nutritionData = new Map();
    this.isLoaded = false;
    
    // Start async initialization
    this.initializeAsync();
  }

  /**
   * ASYNC INITIALIZATION
   * 
   * Loads data asynchronously to avoid blocking constructor
   */
  async initializeAsync() {
    try {
      // Load primary dataset (required)
      this.nutritionData = await this.loadData(this.primaryDataPath, { isPrimary: true });
      
      // Load and merge secondary datasets (best-effort)
      for (const csvPath of this.secondaryCsvPaths) {
        const secondaryMap = this.loadCsvData(csvPath, { isPrimary: false });
        this.mergeSecondaryIntoPrimary(secondaryMap);
      }

      this.isLoaded = true;
      console.log(`✅ CSV Nutrition Service initialized with ${this.nutritionData.size} food items`);
    } catch (error) {
      console.error('❌ Error during async initialization:', error.message);
      this.isLoaded = false;
    }
  }

  /**
   * FIND EXISTING FILE
   * 
   * Looks up the first matching file from candidates in the target directory (case-insensitive)
   */
  findExistingFile(candidates, directory) {
    try {
      const files = fs.readdirSync(directory);
      const lowerFiles = files.map(f => f.toLowerCase());
      for (const candidate of candidates) {
        const idx = lowerFiles.indexOf(candidate.toLowerCase());
        if (idx !== -1) {
          return path.join(directory, files[idx]);
        }
      }
      // fallback to fuzzy contains search
      for (const candidate of candidates) {
        const match = files.find(f => f.toLowerCase().includes(candidate.toLowerCase()));
        if (match) return path.join(directory, match);
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  /**
   * MERGE SECONDARY INTO PRIMARY
   * 
   * Fills missing numeric fields in primary with values from secondary.
   */
  mergeSecondaryIntoPrimary(secondaryMap) {
    if (!secondaryMap || secondaryMap.size === 0) return;
    let filled = 0;
    for (const [key, secVal] of secondaryMap) {
      if (!this.nutritionData.has(key)) {
        this.nutritionData.set(key, secVal);
        continue;
      }
      const priVal = this.nutritionData.get(key);
      const merged = this.mergeNutritionRecords(priVal, secVal);
      if (merged !== priVal) filled += 1;
      this.nutritionData.set(key, merged);
    }
    console.log(`📎 Joined secondary CSV: filled fields for ${filled} items (total now ${this.nutritionData.size})`);
  }

  /**
   * LOAD DATA
   * 
   * Reads Excel or CSV files and processes them into a searchable format
   */
  async loadData(filePath, { isPrimary } = { isPrimary: false }) {
    if (!filePath) {
      console.log('⚠️  No data file path provided, using hardcoded fallback');
      return new Map();
    }

    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.xlsx' || ext === '.xls') {
      return await this.loadExcelData(filePath, { isPrimary });
    } else if (ext === '.csv') {
      return this.loadCsvData(filePath, { isPrimary });
    } else {
      console.log(`⚠️  Unsupported file format: ${ext}, using hardcoded fallback`);
      return new Map();
    }
  }

  /**
   * LOAD EXCEL DATA
   * 
   * Reads Excel files using ExcelJS and processes them into a searchable format
   */
  async loadExcelData(excelPath, { isPrimary } = { isPrimary: false }) {
    try {
      if (!fs.existsSync(excelPath)) {
        console.log(`⚠️  Excel file not found at ${excelPath}, will use hardcoded fallback`);
        return new Map();
      }

      console.log(`📊 Loading Excel data from ${excelPath}...`);
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(excelPath);
      
      // Use first sheet or look for a sheet with nutrition data
      const worksheets = workbook.worksheets;
      const worksheet = worksheets.find(ws => 
        ws.name.toLowerCase().includes('nutrition') || 
        ws.name.toLowerCase().includes('food') ||
        ws.name.toLowerCase().includes('data')
      ) || worksheets[0];
      
      if (!worksheet) {
        console.log('⚠️  No worksheets found in Excel file');
        return new Map();
      }
      
      console.log(`📋 Using sheet: ${worksheet.name}`);
      
      const nutritionMap = new Map();
      let headerRow = null;
      let colIdx = null;
      
      worksheet.eachRow((row, rowNumber) => {
        if (rowNumber === 1) {
          // First row is header
          const rawHeader = row.values.slice(1); // row.values starts at index 1
          const header = rawHeader.map(h => (h || '').toString().toLowerCase().trim());
          colIdx = this.buildHeaderIndex(header);
          headerRow = header;
          return;
        }
        
        if (!colIdx || !row.values || row.values.length <= 1) return;
        
        const columns = row.values.slice(1).map(cell => (cell || '').toString().trim());
        const dishName = (columns[colIdx.name] || '').trim();
        
        if (!dishName) return;
        const normalizedName = this.normalizeFoodName(dishName);

        const record = {
          name: dishName,
          calories: this.safeParse(columns[colIdx.calories]),
          carbs: this.safeParse(columns[colIdx.carbs]),
          protein: this.safeParse(columns[colIdx.protein]),
          fat: this.safeParse(columns[colIdx.fat]),
          sugar: this.safeParse(columns[colIdx.sugar]),
          fiber: this.safeParse(columns[colIdx.fiber]),
          sodium: this.safeParse(columns[colIdx.sodium]),
          calcium: this.safeParse(columns[colIdx.calcium]),
          iron: this.safeParse(columns[colIdx.iron]),
          vitaminC: this.safeParse(columns[colIdx.vitaminC]),
          folate: this.safeParse(columns[colIdx.folate]),
          source: isPrimary ? 'anuvaad_INDB_2024' : 'excel_secondary'
        };

        nutritionMap.set(normalizedName, record);
      });

      console.log(`📊 Loaded ${nutritionMap.size} nutrition records from Excel file ${excelPath}`);
      return nutritionMap;
      
    } catch (error) {
      console.error(`❌ Error loading Excel data from ${excelPath}:`, error.message);
      return new Map();
    }
  }

  /**
   * LOAD CSV DATA
   * 
   * Reads a CSV file and processes it into a searchable format
   */
  loadCsvData(csvPath, { isPrimary } = { isPrimary: false }) {
    try {
      if (!fs.existsSync(csvPath)) {
        console.log(`⚠️  CSV file not found at ${csvPath}, will use hardcoded fallback`);
        return new Map();
      }

      const csvContent = fs.readFileSync(csvPath, 'utf8');
      const lines = csvContent.split('\n');
      if (lines.length === 0) {
        return new Map();
      }

      // Build header map (header-aware parsing)
      const rawHeader = this.parseCsvLine(lines[0]);
      const header = rawHeader.map(h => h.toLowerCase().trim());
      const colIdx = this.buildHeaderIndex(header);

      // Data lines after header
      const dataLines = lines.slice(1);
      const nutritionMap = new Map();

      dataLines.forEach(line => {
        if (line.trim()) {
          const columns = this.parseCsvLine(line);
          if (columns.length === 0) return;

          const dishName = (columns[colIdx.name] || '').trim();
          if (!dishName) return;
          const normalizedName = this.normalizeFoodName(dishName);

          const record = {
            name: dishName,
            calories: this.safeParse(columns[colIdx.calories]),
            carbs: this.safeParse(columns[colIdx.carbs]),
            protein: this.safeParse(columns[colIdx.protein]),
            fat: this.safeParse(columns[colIdx.fat]),
            sugar: this.safeParse(columns[colIdx.sugar]),
            fiber: this.safeParse(columns[colIdx.fiber]),
            sodium: this.safeParse(columns[colIdx.sodium]),
            calcium: this.safeParse(columns[colIdx.calcium]),
            iron: this.safeParse(columns[colIdx.iron]),
            vitaminC: this.safeParse(columns[colIdx.vitaminC]),
            folate: this.safeParse(columns[colIdx.folate]),
            source: isPrimary ? 'anuvaad_INDB_2024' : 'csv_secondary'
          };

          nutritionMap.set(normalizedName, record);
        }
      });

      console.log(`📊 Loaded ${nutritionMap.size} nutrition records from ${csvPath}`);
      return nutritionMap;
      
    } catch (error) {
      console.error(`❌ Error loading CSV data from ${csvPath}:`, error.message);
      return new Map();
    }
  }

  /**
   * BUILD HEADER INDEX
   * 
   * Maps various possible column names to canonical fields.
   */
  buildHeaderIndex(header) {
    const pick = (synonyms) => {
      for (const syn of synonyms) {
        const idx = header.findIndex(h => h === syn || h.replace(/\s+/g, '') === syn.replace(/\s+/g, ''));
        if (idx !== -1) return idx;
      }
      return -1; // not found
    };

    return {
      name: pick(['name', 'food', 'dish', 'item', 'food_name', 'foodname', 'dish_name']),
      calories: pick(['calories', 'kcal', 'energy', 'energy_kcal']),
      carbs: pick(['carbs', 'carbohydrates', 'carbohydrate', 'carbs_g']),
      protein: pick(['protein', 'protein_g', 'prot']),
      fat: pick(['fat', 'total_fat', 'fat_g']),
      fiber: pick(['fiber', 'fibre', 'dietary_fiber', 'dietary fibre']),
      sugar: pick(['sugar', 'sugars', 'sugar_g']),
      sodium: pick(['sodium', 'sodium_mg', 'na', 'salt']),
      calcium: pick(['calcium', 'calcium_mg', 'ca']),
      iron: pick(['iron', 'iron_mg', 'fe']),
      vitaminC: pick(['vitaminc', 'vitamin_c', 'ascorbic_acid', 'vitamin c']),
      folate: pick(['folate', 'folate_µg', 'folate_mcg', 'folic_acid'])
    };
  }

  /**
   * SAFE PARSE FLOAT
   */
  safeParse(val) {
    const num = parseFloat((val || '').toString().replace(/[,\s]/g, ''));
    return Number.isFinite(num) ? num : 0;
  }

  /**
   * MERGE NUTRITION RECORDS
   */
  mergeNutritionRecords(primary, secondary) {
    if (!primary) return secondary;
    if (!secondary) return primary;
    const merged = { ...primary };
    const fields = ['calories', 'protein', 'carbs', 'fat', 'fiber', 'sugar', 'sodium', 'calcium', 'iron', 'vitaminC', 'folate'];
    let changed = false;
    for (const f of fields) {
      const pVal = merged[f];
      const sVal = secondary[f];
      if ((pVal === undefined || pVal === null || pVal === 0) && Number.isFinite(sVal) && sVal > 0) {
        merged[f] = sVal;
        changed = true;
      }
    }
    // Prefer the primary name; if missing, use secondary name
    if ((!merged.name || merged.name.trim() === '') && secondary.name) {
      merged.name = secondary.name;
      changed = true;
    }
    if (changed) merged.source = 'csv_merged';
    return changed ? merged : primary;
  }

  /**
   * PARSE CSV LINE
   * 
   * Handles CSV parsing with proper comma handling
   */
  parseCsvLine(line) {
    const columns = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        columns.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    
    columns.push(current.trim());
    return columns;
  }

  /**
   * NORMALIZE FOOD NAME
   * 
   * Standardizes food names for better matching
   */
  normalizeFoodName(name) {
    return name.toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove special characters
      .replace(/\s+/g, ' ') // Normalize spaces
      .trim();
  }

  /**
   * GET NUTRITION DATA
   * 
   * Main method to get nutrition data from CSV
   */
  getNutritionData(foodName, amount = 100, unit = 'g') {
    // Check if data is loaded
    if (!this.isLoaded) {
      console.log(`⏳ CSV data still loading, using fallback for ${foodName}`);
      return null;
    }
    
    const normalizedName = this.normalizeFoodName(foodName);
    
    // Check cache first
    if (this.nutritionCache.has(normalizedName)) {
      console.log(`💾 Using cached CSV nutrition data for ${foodName}`);
      return this.scaleNutritionData(this.nutritionCache.get(normalizedName), amount, unit);
    }
    
    // Try exact match first
    if (this.nutritionData.has(normalizedName)) {
      console.log(`📊 Found ${foodName} in CSV dataset`);
      const nutrition = this.nutritionData.get(normalizedName);
      this.nutritionCache.set(normalizedName, nutrition);
      return this.scaleNutritionData(nutrition, amount, unit);
    }
    
    // PHASE 2 IMPROVEMENT: Try intelligent Indian food matching BEFORE legacy partial matching
    // This prevents incorrect matches like "Koraishutir Kochuri" -> "Egg in a pepper"
    console.log(`🇮🇳 Attempting intelligent Indian food matching for: ${foodName}`);
    const indianMatch = this.indianFoodMatcher.matchFood(foodName);
    
    if (indianMatch) {
      console.log(`🎯 Indian food match found: ${foodName} -> ${indianMatch.fallback} (${indianMatch.matchMetadata.matchType}, confidence: ${indianMatch.matchMetadata.confidence})`);
      
      // Use the nutrition data from the match
      let matchNutrition;
      if (indianMatch.nutrition) {
        // Direct nutrition from mapping
        matchNutrition = indianMatch.nutrition;
      } else if (indianMatch.estimatedNutrition) {
        // Estimated nutrition for unknown dishes
        matchNutrition = indianMatch.estimatedNutrition;
      } else {
        // Fallback to searching for the fallback dish
        const fallbackNutrition = this.searchForFallbackDish(indianMatch.fallback);
        if (fallbackNutrition) {
          matchNutrition = fallbackNutrition;
        }
      }
      
      if (matchNutrition) {
        // Add source information for tracking
        const nutritionWithSource = {
          ...matchNutrition,
          source: `indian_matcher_${indianMatch.matchMetadata.matchType}`,
          confidence: indianMatch.matchMetadata.confidence,
          originalMapping: indianMatch.fallback
        };
        
        this.nutritionCache.set(normalizedName, nutritionWithSource);
        return this.scaleNutritionData(nutritionWithSource, amount, unit);
      }
    }
    
    // FALLBACK: Try legacy partial matches as last resort
    console.log(`🔍 Trying legacy partial matching for: ${foodName}`);
    const partialMatch = this.findPartialMatch(normalizedName);
    if (partialMatch) {
      console.log(`📊 Found legacy partial match for ${foodName}: ${partialMatch.name}`);
      this.nutritionCache.set(normalizedName, partialMatch);
      return this.scaleNutritionData(partialMatch, amount, unit);
    }
    
    // No match found anywhere
    console.log(`❌ No nutrition data found in CSV, Indian food matcher, or legacy partial matching for ${foodName}`);
    return null;
  }

  /**
   * SEARCH FOR FALLBACK DISH
   * 
   * Searches for nutrition data of a fallback dish suggested by Indian food matcher
   */
  searchForFallbackDish(fallbackDishName) {
    const normalizedFallback = this.normalizeFoodName(fallbackDishName);
    
    // Try exact match first
    if (this.nutritionData.has(normalizedFallback)) {
      console.log(`📊 Found fallback dish in CSV: ${fallbackDishName}`);
      return this.nutritionData.get(normalizedFallback);
    }
    
    // Try partial match for fallback
    const fallbackWords = normalizedFallback.split(' ');
    for (const [key, nutrition] of this.nutritionData) {
      for (const fallbackWord of fallbackWords) {
        if (fallbackWord.length > 2 && key.includes(fallbackWord)) {
          console.log(`📊 Found partial match for fallback ${fallbackDishName}: ${nutrition.name}`);
          return nutrition;
        }
      }
    }
    
    return null;
  }

  /**
   * FIND PARTIAL MATCH
   * 
   * Searches for partial matches in the nutrition data (legacy method)
   */
  findPartialMatch(searchName) {
    const searchWords = searchName.split(' ');
    
    for (const [key, nutrition] of this.nutritionData) {
      const keyWords = key.split(' ');
      
      // Check if any search word matches any key word
      for (const searchWord of searchWords) {
        if (searchWord.length > 2) { // Only consider words longer than 2 chars
          for (const keyWord of keyWords) {
            if (keyWord.includes(searchWord) || searchWord.includes(keyWord)) {
              return nutrition;
            }
          }
        }
      }
    }
    
    return null;
  }

  /**
   * SCALE NUTRITION DATA
   * 
   * Adjust nutrition values based on portion size
   */
  scaleNutritionData(nutrition, amount, unit) {
    const scale = this.getScaleFactor(amount, unit);
    
    return {
      ...nutrition,
      calories: Math.round(nutrition.calories * scale),
      protein: Math.round(nutrition.protein * scale * 10) / 10,
      carbs: Math.round(nutrition.carbs * scale * 10) / 10,
      fat: Math.round(nutrition.fat * scale * 10) / 10,
      fiber: Math.round(nutrition.fiber * scale * 10) / 10,
      sugar: Math.round(nutrition.sugar * scale * 10) / 10,
      sodium: Math.round(nutrition.sodium * scale),
      calcium: Math.round(nutrition.calcium * scale),
      iron: Math.round(nutrition.iron * scale * 100) / 100,
      vitaminC: Math.round(nutrition.vitaminC * scale * 10) / 10,
      folate: Math.round(nutrition.folate * scale * 10) / 10,
      amount: amount,
      unit: unit
    };
  }

  /**
   * GET SCALE FACTOR
   * 
   * Convert different units to standard 100g scale
   */
  getScaleFactor(amount, unit) {
    const unitConversions = {
      'g': 1,
      'gram': 1,
      'grams': 1,
      'kg': 1000,
      'kgs': 1000,
      'ml': 1, // Approximate for liquids
      'l': 1000,
      'cup': 240, // Approximate
      'cups': 240,
      'tbsp': 15,
      'tablespoon': 15,
      'tablespoons': 15,
      'tsp': 5,
      'teaspoon': 5,
      'teaspoons': 5,
      'bowl': 200, // Approximate for Indian meals
      'bowls': 200,
      'piece': 50, // Approximate
      'pieces': 50,
      'slice': 30, // Approximate
      'slices': 30
    };
    
    const conversion = unitConversions[unit?.toLowerCase()] || 1;
    return (amount * conversion) / 100; // Scale to per 100g
  }

  /**
   * SEARCH FOODS
   * 
   * Search for foods in the dataset (useful for debugging)
   */
  searchFoods(query) {
    const results = [];
    const searchQuery = this.normalizeFoodName(query);
    
    for (const [key, nutrition] of this.nutritionData) {
      if (key.includes(searchQuery)) {
        results.push({
          name: nutrition.name,
          calories: nutrition.calories,
          protein: nutrition.protein,
          carbs: nutrition.carbs,
          fat: nutrition.fat
        });
      }
    }
    
    return results.slice(0, 10); // Return first 10 matches
  }

  /**
   * GET STATS
   * 
   * Get information about the loaded data and matching performance
   */
  getStats() {
    return {
      totalFoods: this.nutritionData.size,
      cachedItems: this.nutritionCache.size,
      primaryDataPath: this.primaryDataPath,
      isLoaded: this.nutritionData.size > 0,
      // Phase 2 improvement: Indian food matcher statistics
      indianFoodMatcher: this.indianFoodMatcher ? this.indianFoodMatcher.getMatchingStats() : null
    };
  }

  /**
   * CLEAR CACHE
   * 
   * Clear nutrition cache (useful for testing)
   */
  clearCache() {
    this.nutritionCache.clear();
    console.log('🗑️  CSV nutrition cache cleared');
  }
}

module.exports = CsvNutritionService;
