/**
 * NUTRITION SERVICE MANAGER
 * 
 * PHASE 4B: Unified Nutrition Data Management
 * 
 * Orchestrates multiple nutrition data sources with intelligent fallbacks:
 * 1. USDA FoodData Central (Primary - most accurate for common foods)
 * 2. Indian Food Matcher (Regional specialization) 
 * 3. CSV/Excel Local Data (Backup Indian foods)
 * 4. Spoonacular API (Removed)
 * 
 * This ensures maximum accuracy while maintaining system reliability
 */

const USDANutritionService = require('./usdaNutritionService');
const CsvNutritionService = require('./csvNutritionService');
// axios no longer needed after removing Spoonacular

class NutritionServiceManager {
  constructor() {
    console.log('🍎 Initializing Unified Nutrition Service Manager...');
    
    // Initialize all nutrition services
    this.usdaService = new USDANutritionService();
    this.csvService = new CsvNutritionService();
    
    // Service priority and configuration
    this.servicePriority = [
      { name: 'usda', service: this.usdaService, enabled: !!process.env.USDA_API_KEY },
      { name: 'csv_indian', service: this.csvService, enabled: true }
    ];
    
    // Performance tracking
    this.stats = {
      totalRequests: 0,
      serviceUsage: {
        usda: { requests: 0, successes: 0, failures: 0 },
        csv_indian: { requests: 0, successes: 0, failures: 0 }
      },
      averageResponseTime: 0,
      lastRequest: null
    };
    
    console.log('✅ Nutrition Service Manager initialized with layered fallback strategy');
    this.logServiceStatus();
  }

  /**
   * MAIN NUTRITION LOOKUP METHOD
   * 
   * Tries services in priority order with intelligent fallbacks
   */
  async getNutritionData(foodName, amount = 100, unit = 'g') {
    const startTime = Date.now();
    this.stats.totalRequests++;
    this.stats.lastRequest = new Date().toISOString();
    
    console.log(`🔍 Nutrition lookup: "${foodName}" (${amount}${unit})`);
    
    // Try each service in priority order
    for (const serviceConfig of this.servicePriority) {
      if (!serviceConfig.enabled) {
        console.log(`⏭️ Skipping ${serviceConfig.name} (disabled)`);
        continue;
      }
      
      try {
        console.log(`🎯 Trying ${serviceConfig.name} for "${foodName}"...`);
        
        let nutritionData = null;
        
        // Call the appropriate service
        if (serviceConfig.name === 'usda') {
          nutritionData = await this.usdaService.getNutritionData(foodName, amount, unit);
        } else if (serviceConfig.name === 'csv_indian') {
          nutritionData = this.csvService.getNutritionData(foodName, amount, unit);
        }
        
        // Record attempt
        this.stats.serviceUsage[serviceConfig.name].requests++;
        
        if (nutritionData) {
          // Success! Record and return
          this.stats.serviceUsage[serviceConfig.name].successes++;
          
          const responseTime = Date.now() - startTime;
          this.updateAverageResponseTime(responseTime);
          
          // Add service metadata
          nutritionData.sourceService = serviceConfig.name;
          nutritionData.responseTime = responseTime;
          nutritionData.timestamp = new Date().toISOString();
          
          console.log(`✅ ${serviceConfig.name} found nutrition for "${foodName}" in ${responseTime}ms`);
          return nutritionData;
        } else {
          // Service returned null, try next
          this.stats.serviceUsage[serviceConfig.name].failures++;
          console.log(`❌ ${serviceConfig.name} returned no data for "${foodName}"`);
        }
        
      } catch (error) {
        // Service threw error, record and try next
        this.stats.serviceUsage[serviceConfig.name].failures++;
        console.warn(`❌ ${serviceConfig.name} error for "${foodName}": ${error.message}`);
      }
    }
    
    // All services failed
    const responseTime = Date.now() - startTime;
    console.error(`❌ All nutrition services failed for "${foodName}" after ${responseTime}ms`);
    
    return null;
  }

  // Spoonacular integration removed

  /**
   * BATCH NUTRITION LOOKUP
   * 
   * Efficiently processes multiple food items
   */
  async getBatchNutrition(foodItems) {
    console.log(`🔄 Batch nutrition lookup for ${foodItems.length} items`);
    
    const results = [];
    for (const item of foodItems) {
      const { name, amount = 100, unit = 'g' } = item;
      
      try {
        const nutrition = await this.getNutritionData(name, amount, unit);
        results.push({
          foodName: name,
          nutrition,
          success: nutrition !== null,
          sourceService: nutrition?.sourceService || 'none'
        });
      } catch (error) {
        results.push({
          foodName: name,
          nutrition: null,
          success: false,
          error: error.message,
          sourceService: 'error'
        });
      }
    }
    
    return results;
  }

  /**
   * SERVICE HEALTH CHECK
   * 
   * Tests all nutrition services and reports status
   */
  async healthCheck() {
    console.log('🏥 Running nutrition services health check...');
    
    const healthResults = {
      overall: 'healthy',
      services: {},
      timestamp: new Date().toISOString()
    };
    
    // Test USDA service
    try {
      const usdaHealth = await this.usdaService.healthCheck();
      healthResults.services.usda = usdaHealth;
    } catch (error) {
      healthResults.services.usda = { healthy: false, error: error.message };
    }
    
    // Test CSV service (always available)
    const csvStats = this.csvService.getStats();
    healthResults.services.csv_indian = {
      healthy: csvStats.isLoaded,
      totalFoods: csvStats.totalFoods,
      cachedItems: csvStats.cachedItems
    };
    
    // Spoonacular health check removed
    
    // Determine overall health
    const unhealthyServices = Object.values(healthResults.services).filter(s => !s.healthy);
    if (unhealthyServices.length === Object.keys(healthResults.services).length) {
      healthResults.overall = 'critical';
    } else if (unhealthyServices.length > 0) {
      healthResults.overall = 'degraded';
    }
    
    return healthResults;
  }

  /**
   * PERFORMANCE MONITORING
   */
  
  updateAverageResponseTime(responseTime) {
    if (this.stats.averageResponseTime === 0) {
      this.stats.averageResponseTime = responseTime;
    } else {
      // Exponential moving average
      this.stats.averageResponseTime = (this.stats.averageResponseTime * 0.8) + (responseTime * 0.2);
    }
  }
  
  getStats() {
    // Calculate success rates for each service
    const serviceStats = {};
    Object.entries(this.stats.serviceUsage).forEach(([serviceName, stats]) => {
      serviceStats[serviceName] = {
        ...stats,
        successRate: stats.requests > 0 ? 
          Math.round((stats.successes / stats.requests) * 100) : 0
      };
    });
    
    return {
      totalRequests: this.stats.totalRequests,
      averageResponseTime: Math.round(this.stats.averageResponseTime),
      serviceUsage: serviceStats,
      lastRequest: this.stats.lastRequest,
      serviceConfiguration: this.servicePriority.map(s => ({
        name: s.name,
        enabled: s.enabled,
        priority: this.servicePriority.indexOf(s) + 1
      }))
    };
  }
  
  logServiceStatus() {
    console.log('\n🔧 Nutrition Service Configuration:');
    this.servicePriority.forEach((service, index) => {
      const status = service.enabled ? '✅ ENABLED' : '❌ DISABLED';
      console.log(`   ${index + 1}. ${service.name}: ${status}`);
    });
    console.log('');
  }

  /**
   * CONFIGURATION METHODS
   */
  
  enableService(serviceName) {
    const service = this.servicePriority.find(s => s.name === serviceName);
    if (service) {
      service.enabled = true;
      console.log(`✅ Enabled nutrition service: ${serviceName}`);
      this.logServiceStatus();
    }
  }
  
  disableService(serviceName) {
    const service = this.servicePriority.find(s => s.name === serviceName);
    if (service) {
      service.enabled = false;
      console.log(`❌ Disabled nutrition service: ${serviceName}`);
      this.logServiceStatus();
    }
  }
  
  clearCaches() {
    this.usdaService.clearCache();
    this.csvService.clearCache?.();
    console.log('🗑️ All nutrition service caches cleared');
  }
}

module.exports = NutritionServiceManager;
