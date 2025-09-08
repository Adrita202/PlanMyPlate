/**
 * AI SERVICE MANAGER
 * 
 * PHASE 4A ENHANCEMENT: Complete AI Service Integration
 * - OpenAI GPT integration added
 * - Anthropic Claude integration added
 * - Real API calls for all 4 services
 * 
 * PHASE 3 ENHANCEMENT: Cascading AI Service Strategy with Circuit Breaker Pattern
 * 
 * Solves the problem of:
 * - ❌ All AI services failed
 * - ⚠️ lunch Option 1 using fallback: AI selection failed for Option 1
 * - 🎲 Using random selection for Option 2
 * 
 * Features:
 * - Cascading service priority (Gemini → Groq → OpenAI → Anthropic)
 * - Circuit breaker pattern for service health monitoring
 * - Intelligent rule-based fallback instead of random selection
 * - Service health tracking and automatic recovery
 * - Template scoring system for optimal fallback selection
 */

const CircuitBreaker = require('./circuitBreaker');

// Import AI service SDKs
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Groq = require('groq-sdk');
const OpenAI = require('openai');
const Anthropic = require('@anthropic-ai/sdk');

class AIServiceManager {
  constructor() {
    console.log('🤖 Initializing AI Service Manager with cascading strategy...');
    
    // Initialize AI service clients
    this.initializeAIClients();
    
    // Define service priority order - higher priority = tried first
    this.services = [
      { 
        name: 'gemini', 
        priority: 1, 
        description: 'Google Gemini AI (Primary)',
        healthCheck: () => this.checkGeminiHealth()
      },
      { 
        name: 'groq', 
        priority: 2, 
        description: 'Groq AI (Secondary)',
        healthCheck: () => this.checkGroqHealth()
      },
      { 
        name: 'openai', 
        priority: 3, 
        description: 'OpenAI GPT (Tertiary)',
        healthCheck: () => this.checkOpenAIHealth()
      },
      { 
        name: 'anthropic', 
        priority: 4, 
        description: 'Anthropic Claude (Quaternary)',
        healthCheck: () => this.checkAnthropicHealth()
      }
    ];
    
    // Initialize circuit breakers for each service
    this.circuitBreakers = new Map();
    this.services.forEach(service => {
      this.circuitBreakers.set(service.name, new CircuitBreaker(
        5,      // failureThreshold: 5 failures before opening
        60000,  // recoveryTimeout: 60 seconds
        service.name
      ));
    });
    
    // Service performance tracking
    this.serviceStats = new Map();
    this.services.forEach(service => {
      this.serviceStats.set(service.name, {
        totalRequests: 0,
        successCount: 0,
        failureCount: 0,
        averageResponseTime: 0,
        lastSuccess: null,
        lastFailure: null,
        currentStreak: 0, // consecutive successes/failures
        isHealthy: true
      });
    });
    
    // Template selection scoring system
    this.templateSelector = new TemplateSelector();
    
    console.log(`✅ AI Service Manager initialized with ${this.services.length} services and circuit breakers`);
  }

  /**
   * INITIALIZE AI SERVICE CLIENTS
   * 
   * Sets up authenticated clients for all AI services
   */
  initializeAIClients() {
    try {
      // Initialize Gemini AI
      if (process.env.GEMINI_API_KEY) {
        this.geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        console.log('✅ Gemini AI client initialized');
      } else {
        console.warn('⚠️ GEMINI_API_KEY not found in environment');
      }

      // Initialize Groq AI
      if (process.env.GROQ_API_KEY) {
        this.groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
        console.log('✅ Groq AI client initialized');
      } else {
        console.warn('⚠️ GROQ_API_KEY not found in environment');
      }

      // Initialize OpenAI
      if (process.env.OPENAI_API_KEY) {
        this.openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        console.log('✅ OpenAI client initialized');
      } else {
        console.warn('⚠️ OPENAI_API_KEY not found in environment');
      }

      // Initialize Anthropic
      if (process.env.ANTHROPIC_API_KEY) {
        this.anthropicClient = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
        console.log('✅ Anthropic client initialized');
      } else {
        console.warn('⚠️ ANTHROPIC_API_KEY not found in environment');
      }

    } catch (error) {
      console.error('❌ Error initializing AI clients:', error.message);
    }
  }

  /**
   * MAIN AI SERVICE SELECTION METHOD
   * 
   * Attempts to select meal using cascading AI services with intelligent fallback
   */
  async selectMeal(templates, userProfile, mealType, selectionContext = {}) {
    const startTime = Date.now();
    console.log(`🎯 Starting AI meal selection for ${mealType} (${templates.length} templates available)`);
    
    const availableServices = this.getAvailableServices();
    console.log(`🔄 Available services: ${availableServices.map(s => s.name).join(', ')}`);
    
    // Try each service in priority order
    for (const service of availableServices) {
      const serviceStartTime = Date.now(); // Move outside try block to fix scope issue
      
      try {
        console.log(`🤖 Attempting meal selection with ${service.name}...`);
        
        // Check if service is healthy via circuit breaker
        const circuitBreaker = this.circuitBreakers.get(service.name);
        
        const result = await circuitBreaker.call(async () => {
          return await this.callAIService(service, templates, userProfile, mealType, selectionContext);
        });
        
        // Record success
        const responseTime = Date.now() - serviceStartTime;
        this.recordServiceSuccess(service.name, responseTime);
        
        console.log(`✅ ${service.name} succeeded in ${responseTime}ms`);
        return {
          result,
          source: service.name,
          responseTime,
          totalTime: Date.now() - startTime,
          fallbackUsed: false
        };
        
      } catch (error) {
        const responseTime = Date.now() - serviceStartTime;
        console.warn(`❌ ${service.name} failed after ${responseTime}ms: ${error.message}`);
        
        // Record failure
        this.recordServiceFailure(service.name, error.message, responseTime);
        
        // Continue to next service
        continue;
      }
    }
    
    // All AI services failed - use intelligent fallback
    console.warn('🚨 All AI services failed, using intelligent fallback selection');
    return await this.intelligentFallback(templates, userProfile, mealType, selectionContext, Date.now() - startTime);
  }

  /**
   * CALL AI SERVICE
   * 
   * Calls the appropriate AI service for meal selection
   */
  async callAIService(service, templates, userProfile, mealType, selectionContext) {
    switch (service.name) {
      case 'gemini':
        return await this.callGeminiService(templates, userProfile, mealType, selectionContext);
      case 'groq':
        return await this.callGroqService(templates, userProfile, mealType, selectionContext);
      case 'openai':
        return await this.callOpenAIService(templates, userProfile, mealType, selectionContext);
      case 'anthropic':
        return await this.callAnthropicService(templates, userProfile, mealType, selectionContext);
      default:
        throw new Error(`Unknown AI service: ${service.name}`);
    }
  }

  /**
   * INTELLIGENT FALLBACK
   * 
   * Rule-based selection instead of random selection when all AI services fail
   */
  async intelligentFallback(templates, userProfile, mealType, selectionContext, elapsedTime) {
    console.log('🧠 Starting intelligent fallback meal selection...');
    
    try {
      // Score all templates using rule-based system
      const scoredTemplates = templates.map(template => {
        const score = this.templateSelector.calculateTemplateScore(template, userProfile, mealType);
        return {
          template,
          score,
          reasons: [`Template scored ${score} points for ${userProfile.healthGoal} goal`]
        };
      });
      
      // Sort by score (highest first)
      scoredTemplates.sort((a, b) => b.score - a.score);
      
      const bestTemplate = scoredTemplates[0];
      
      console.log(`🎯 Intelligent fallback selected: ${bestTemplate.template.name} (score: ${bestTemplate.score})`);
      console.log(`📊 Selection reasons: ${bestTemplate.reasons.join(', ')}`);
      
      // Add some intelligence for customization text
      const customizationText = this.generateIntelligentCustomization(bestTemplate.template, userProfile, mealType);
      
      const fallbackResult = {
        selectedTemplateId: bestTemplate.template.id,
        customizationText,
        fallbackMetadata: {
          score: bestTemplate.score,
          reasons: bestTemplate.reasons,
          totalTemplatesConsidered: templates.length,
          selectionMethod: 'intelligent_rule_based'
        }
      };
      
      return {
        result: fallbackResult,
        source: 'intelligent_fallback',
        totalTime: elapsedTime,
        fallbackUsed: true
      };
      
    } catch (error) {
      console.error('❌ Intelligent fallback failed, using emergency fallback:', error.message);
      
      // Emergency fallback - select first template that meets basic criteria
      const emergencyTemplate = templates.find(t => 
        t.price <= (userProfile.budget?.daily || 200) * 0.3 && // Within budget
        (userProfile.dietType === 'both' || 
         (userProfile.dietType === 'veg' && t.isVegetarian) ||
         (userProfile.dietType === 'non-veg' && !t.isVegetarian))
      ) || templates[0]; // Last resort: first template
      
      const emergencyResult = {
        selectedTemplateId: emergencyTemplate.id,
        customizationText: `Prepare this ${mealType} dish according to ${userProfile.healthGoal} goals and ${userProfile.dietType} preferences.`,
        fallbackMetadata: {
          selectionMethod: 'emergency_fallback',
          reason: 'intelligent_fallback_failed'
        }
      };
      
      return {
        result: emergencyResult,
        source: 'emergency_fallback',
        totalTime: elapsedTime,
        fallbackUsed: true
      };
    }
  }

  /**
   * GENERATE INTELLIGENT CUSTOMIZATION
   * 
   * Creates contextual customization text based on user profile and meal type
   */
  generateIntelligentCustomization(template, userProfile, mealType) {
    const customizations = [];
    
    // Health goal customizations
    switch (userProfile.healthGoal) {
      case 'gain':
        customizations.push('increase portion size for muscle gain');
        customizations.push('add healthy fats and protein');
        break;
      case 'lose':
        customizations.push('reduce oil and keep portions moderate');
        customizations.push('emphasize vegetables and lean protein');
        break;
      case 'maintain':
        customizations.push('maintain balanced nutrition');
        break;
    }
    
    // Diet type customizations
    if (userProfile.dietType === 'veg' && !template.isVegetarian) {
      customizations.push('substitute with vegetarian alternatives');
    }
    
    // Meal type specific customizations
    switch (mealType) {
      case 'breakfast':
        customizations.push('make it energizing for the day ahead');
        break;
      case 'lunch':
        customizations.push('ensure it provides sustained energy');
        break;
      case 'dinner':
        customizations.push('keep it light but satisfying');
        break;
      case 'snacks':
        customizations.push('make it healthy and portion-controlled');
        break;
    }
    
    // Regional preferences
    if (userProfile.location?.state) {
      customizations.push(`adapt to ${userProfile.location.state} taste preferences`);
    }
    
    return `Prepare this ${template.name} with the following modifications: ${customizations.join(', ')}.`;
  }

  /**
   * SERVICE AVAILABILITY AND HEALTH CHECKS
   */
  
  getAvailableServices() {
    return this.services
      .filter(service => {
        const circuitBreaker = this.circuitBreakers.get(service.name);
        const stats = this.serviceStats.get(service.name);
        
        // Service is available if circuit breaker is not open and service appears healthy
        return circuitBreaker.state !== 'OPEN' && stats.isHealthy;
      })
      .sort((a, b) => a.priority - b.priority); // Sort by priority (lower number = higher priority)
  }

  /**
   * REAL AI SERVICE CALLS
   * 
   * PHASE 4A: Actual integration with AI service APIs
   */
  
  async callGeminiService(templates, userProfile, mealType, context) {
    if (!this.geminiClient) {
      throw new Error('Gemini client not initialized - check API key');
    }

    try {
      const model = this.geminiClient.getGenerativeModel({ model: 'gemini-pro' });
      const prompt = this.buildMealSelectionPrompt(templates, userProfile, mealType, 'gemini');
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      return this.parseAIResponse(text, templates);
    } catch (error) {
      throw new Error(`Gemini API error: ${error.message}`);
    }
  }

  async callGroqService(templates, userProfile, mealType, context) {
    if (!this.groqClient) {
      throw new Error('Groq client not initialized - check API key');
    }

    try {
      const prompt = this.buildMealSelectionPrompt(templates, userProfile, mealType, 'groq');
      
      const chatCompletion = await this.groqClient.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama3-8b-8192',
        temperature: 0.3,
        max_tokens: 500,
      });

      const text = chatCompletion.choices[0]?.message?.content;
      if (!text) throw new Error('No response from Groq');
      
      return this.parseAIResponse(text, templates);
    } catch (error) {
      throw new Error(`Groq API error: ${error.message}`);
    }
  }

  async callOpenAIService(templates, userProfile, mealType, context) {
    if (!this.openaiClient) {
      throw new Error('OpenAI client not initialized - check API key');
    }

    try {
      const prompt = this.buildMealSelectionPrompt(templates, userProfile, mealType, 'openai');
      
      const response = await this.openaiClient.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 500,
      });

      const text = response.choices[0]?.message?.content;
      if (!text) throw new Error('No response from OpenAI');
      
      return this.parseAIResponse(text, templates);
    } catch (error) {
      throw new Error(`OpenAI API error: ${error.message}`);
    }
  }

  async callAnthropicService(templates, userProfile, mealType, context) {
    if (!this.anthropicClient) {
      throw new Error('Anthropic client not initialized - check API key');
    }

    try {
      const prompt = this.buildMealSelectionPrompt(templates, userProfile, mealType, 'anthropic');
      
      const response = await this.anthropicClient.messages.create({
        model: 'claude-3-haiku-20240307',
        max_tokens: 500,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
      });

      const text = response.content[0]?.text;
      if (!text) throw new Error('No response from Anthropic');
      
      return this.parseAIResponse(text, templates);
    } catch (error) {
      throw new Error(`Anthropic API error: ${error.message}`);
    }
  }

  /**
   * BUILD MEAL SELECTION PROMPT
   * 
   * Creates optimized prompts for each AI service
   */
  buildMealSelectionPrompt(templates, userProfile, mealType, aiService) {
    const templateList = templates.map((t, i) => 
      `${i + 1}. ${t.name} (ID: ${t.id}) - ₹${t.price}, ${t.calories} cal, ${t.isVegetarian ? 'Veg' : 'Non-Veg'}`
    ).join('\n');

    return `You are a nutrition expert helping select the best ${mealType} meal.

USER PROFILE:
- Health Goal: ${userProfile.healthGoal}
- Diet Type: ${userProfile.dietType}
- Daily Budget: ₹${userProfile.budget?.daily || 200}
- Location: ${userProfile.location?.state || 'India'}
- Favorites: ${userProfile.favoriteIngredients?.join(', ') || 'None'}
- Dislikes: ${userProfile.dislikedIngredients?.join(', ') || 'None'}

AVAILABLE TEMPLATES:
${templateList}

Select the BEST template ID (just the number) and provide 2-3 sentence customization for this user's ${userProfile.healthGoal} goal.

Respond in this EXACT format:
TEMPLATE_ID: [number]
CUSTOMIZATION: [your customization text]`;
  }

  /**
   * PARSE AI RESPONSE
   * 
   * Extracts template ID and customization from AI response
   */
  parseAIResponse(text, templates) {
    try {
      const templateIdMatch = text.match(/TEMPLATE_ID:\s*(\d+)/i);
      const customizationMatch = text.match(/CUSTOMIZATION:\s*(.+)/is);
      
      if (!templateIdMatch) {
        throw new Error('Could not parse template ID from AI response');
      }
      
      const selectedTemplateId = parseInt(templateIdMatch[1]);
      const customizationText = customizationMatch ? customizationMatch[1].trim() : 
        'Prepare this meal according to your health goals and preferences.';
      
      // Validate template ID exists
      const templateExists = templates.some(t => t.id === selectedTemplateId);
      if (!templateExists) {
        throw new Error(`AI selected invalid template ID: ${selectedTemplateId}`);
      }
      
      return {
        selectedTemplateId,
        customizationText
      };
    } catch (error) {
      throw new Error(`Failed to parse AI response: ${error.message}`);
    }
  }

  /**
   * HEALTH CHECK METHODS
   */
  
  async checkGeminiHealth() {
    // In production, this would ping Gemini health endpoint
    return { healthy: false, latency: 0 };
  }

  async checkGroqHealth() {
    // In production, this would ping Groq health endpoint
    return { healthy: false, latency: 0 };
  }

  async checkOpenAIHealth() {
    // In production, this would ping OpenAI health endpoint
    return { healthy: false, latency: 0 };
  }

  async checkAnthropicHealth() {
    // In production, this would ping Anthropic health endpoint
    return { healthy: false, latency: 0 };
  }

  /**
   * SERVICE PERFORMANCE TRACKING
   */
  
  recordServiceSuccess(serviceName, responseTime) {
    const stats = this.serviceStats.get(serviceName);
    if (!stats) return;
    
    stats.totalRequests++;
    stats.successCount++;
    stats.lastSuccess = new Date();
    stats.currentStreak = stats.currentStreak >= 0 ? stats.currentStreak + 1 : 1;
    stats.isHealthy = true;
    
    // Update average response time (exponential moving average)
    stats.averageResponseTime = stats.averageResponseTime === 0 ? 
      responseTime : 
      (stats.averageResponseTime * 0.8) + (responseTime * 0.2);
    
    console.log(`📊 ${serviceName} success recorded: ${stats.successCount}/${stats.totalRequests} (${Math.round((stats.successCount/stats.totalRequests)*100)}% success rate)`);
  }
  
  recordServiceFailure(serviceName, errorMessage, responseTime = 0) {
    const stats = this.serviceStats.get(serviceName);
    if (!stats) return;
    
    stats.totalRequests++;
    stats.failureCount++;
    stats.lastFailure = new Date();
    stats.currentStreak = stats.currentStreak <= 0 ? stats.currentStreak - 1 : -1;
    
    // Mark as unhealthy if too many consecutive failures
    if (stats.currentStreak <= -3) {
      stats.isHealthy = false;
      console.warn(`⚠️ ${serviceName} marked as unhealthy due to consecutive failures`);
    }
    
    console.log(`📊 ${serviceName} failure recorded: ${stats.failureCount}/${stats.totalRequests} failures (error: ${errorMessage})`);
  }

  /**
   * MONITORING AND STATISTICS
   */
  
  getServiceStats() {
    const stats = {};
    
    for (const [serviceName, serviceStats] of this.serviceStats) {
      const circuitBreaker = this.circuitBreakers.get(serviceName);
      
      stats[serviceName] = {
        ...serviceStats,
        circuitBreakerState: circuitBreaker.state,
        successRate: serviceStats.totalRequests > 0 ? 
          Math.round((serviceStats.successCount / serviceStats.totalRequests) * 100) : 0,
        isAvailable: this.getAvailableServices().some(s => s.name === serviceName)
      };
    }
    
    return {
      services: stats,
      summary: {
        totalServices: this.services.length,
        availableServices: this.getAvailableServices().length,
        healthyServices: Array.from(this.serviceStats.values()).filter(s => s.isHealthy).length
      }
    };
  }
  
  resetStats() {
    this.serviceStats.forEach(stats => {
      stats.totalRequests = 0;
      stats.successCount = 0;
      stats.failureCount = 0;
      stats.averageResponseTime = 0;
      stats.lastSuccess = null;
      stats.lastFailure = null;
      stats.currentStreak = 0;
      stats.isHealthy = true;
    });
    
    this.circuitBreakers.forEach(cb => cb.reset());
    console.log('📊 AI Service Manager stats reset');
  }
}

/**
 * TEMPLATE SELECTOR
 * 
 * Rule-based template selection system for intelligent fallbacks
 */
class TemplateSelector {
  calculateTemplateScore(template, userProfile, mealType) {
    let score = 0;
    const reasons = [];
    
    // Health goal alignment (high priority)
    if (userProfile.healthGoal === 'gain' && template.calories > 400) {
      score += 25;
      reasons.push('high-calorie for weight gain');
    }
    if (userProfile.healthGoal === 'lose' && template.calories < 350) {
      score += 25;
      reasons.push('moderate-calorie for weight loss');
    }
    if (userProfile.healthGoal === 'maintain' && template.calories >= 300 && template.calories <= 500) {
      score += 20;
      reasons.push('balanced calories for maintenance');
    }
    
    // Budget alignment (high priority)
    const dailyBudget = userProfile.budget?.daily || 200;
    const mealBudgetTarget = dailyBudget * 0.25; // 25% of daily budget per meal
    
    if (template.price <= mealBudgetTarget) {
      score += 20;
      reasons.push('within budget');
    } else if (template.price <= mealBudgetTarget * 1.2) {
      score += 10;
      reasons.push('slightly over budget but acceptable');
    }
    
    // Diet preference alignment (high priority)
    if (userProfile.dietType === 'both') {
      score += 15;
      reasons.push('flexible diet preference');
    } else if (userProfile.dietType === 'veg' && template.isVegetarian) {
      score += 20;
      reasons.push('matches vegetarian preference');
    } else if (userProfile.dietType === 'non-veg' && !template.isVegetarian) {
      score += 20;
      reasons.push('matches non-vegetarian preference');
    } else if (userProfile.dietType === 'veg' && !template.isVegetarian) {
      score -= 30; // Heavy penalty for diet mismatch
      reasons.push('diet preference mismatch (penalty)');
    }
    
    // Regional preference (medium priority)
    if (template.region === userProfile.location?.state?.toLowerCase()) {
      score += 15;
      reasons.push('matches regional preference');
    }
    
    // Nutritional completeness (medium priority)
    if (template.nutrition?.protein > 10) {
      score += 8;
      reasons.push('good protein content');
    }
    if (template.nutrition?.fiber > 5) {
      score += 5;
      reasons.push('high fiber');
    }
    
    // Meal type appropriateness (medium priority)
    if (this.isMealTypeAppropriate(template, mealType)) {
      score += 12;
      reasons.push('appropriate for meal type');
    }
    
    // Favorite ingredients bonus (low priority)
    if (userProfile.favoriteIngredients && userProfile.favoriteIngredients.length > 0) {
      const hasLikedIngredients = userProfile.favoriteIngredients.some(fav => 
        template.name.toLowerCase().includes(fav.toLowerCase()) ||
        (template.ingredients && template.ingredients.some(ing => 
          ing.toLowerCase().includes(fav.toLowerCase())
        ))
      );
      if (hasLikedIngredients) {
        score += 8;
        reasons.push('contains favorite ingredients');
      }
    }
    
    // Disliked ingredients penalty (high priority)
    if (userProfile.dislikedIngredients && userProfile.dislikedIngredients.length > 0) {
      const hasDislikedIngredients = userProfile.dislikedIngredients.some(dislike => 
        template.name.toLowerCase().includes(dislike.toLowerCase()) ||
        (template.ingredients && template.ingredients.some(ing => 
          ing.toLowerCase().includes(dislike.toLowerCase())
        ))
      );
      if (hasDislikedIngredients) {
        score -= 25; // Heavy penalty
        reasons.push('contains disliked ingredients (penalty)');
      }
    }
    
    return Math.max(0, score); // Ensure non-negative score
  }
  
  getScoreReasons(template, userProfile, mealType) {
    // This method would return the reasons for scoring (for logging/debugging)
    const reasons = [];
    this.calculateTemplateScore(template, userProfile, mealType); // This populates reasons as side effect
    return reasons;
  }
  
  isMealTypeAppropriate(template, mealType) {
    const appropriateCalories = {
      breakfast: { min: 250, max: 450 },
      lunch: { min: 400, max: 700 },
      dinner: { min: 350, max: 650 },
      snacks: { min: 100, max: 300 }
    };
    
    const range = appropriateCalories[mealType];
    if (!range) return true; // Unknown meal type, assume appropriate
    
    const calories = template.calories || 300; // Default if not specified
    return calories >= range.min && calories <= range.max;
  }
}

module.exports = AIServiceManager;
