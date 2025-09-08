/**
 * CIRCUIT BREAKER PATTERN
 * 
 * PHASE 3 ENHANCEMENT: Circuit Breaker Pattern for AI Services
 * 
 * Prevents cascading failures by temporarily disabling failing services
 * and allowing them to recover gracefully.
 * 
 * States:
 * - CLOSED: Normal operation, requests pass through
 * - OPEN: Service is failing, requests are blocked
 * - HALF_OPEN: Testing if service has recovered
 * 
 * Features:
 * - Configurable failure threshold and recovery timeout
 * - Automatic state transitions based on success/failure patterns
 * - Service health monitoring and recovery detection
 * - Detailed logging for monitoring and debugging
 */

class CircuitBreaker {
  constructor(failureThreshold = 5, recoveryTimeout = 60000, serviceName = 'unknown') {
    this.failureThreshold = failureThreshold;
    this.recoveryTimeout = recoveryTimeout;
    this.serviceName = serviceName;
    
    // Circuit breaker state
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.failureCount = 0;
    this.lastFailureTime = null;
    this.nextRetryTime = 0;
    
    // Statistics for monitoring
    this.stats = {
      totalRequests: 0,
      successCount: 0,
      failureCount: 0,
      circuitOpenCount: 0,
      lastStateChange: new Date(),
      stateHistory: []
    };
    
    console.log(`🔌 Circuit Breaker initialized for ${this.serviceName} (threshold: ${this.failureThreshold}, timeout: ${this.recoveryTimeout}ms)`);
  }

  /**
   * MAIN CIRCUIT BREAKER CALL METHOD
   * 
   * Executes the service function with circuit breaker protection
   */
  async call(serviceFunction) {
    this.stats.totalRequests++;
    
    // Check current state and decide whether to allow the call
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextRetryTime) {
        const timeUntilRetry = Math.round((this.nextRetryTime - Date.now()) / 1000);
        throw new Error(`Circuit breaker is OPEN for ${this.serviceName} (retry in ${timeUntilRetry}s)`);
      } else {
        // Time to test if service has recovered
        this.setState('HALF_OPEN');
        console.log(`🔄 Circuit breaker for ${this.serviceName} moving to HALF_OPEN for recovery test`);
      }
    }
    
    try {
      // Execute the service function
      const startTime = Date.now();
      const result = await serviceFunction();
      const responseTime = Date.now() - startTime;
      
      // Success - record it and potentially close the circuit
      this.onSuccess(responseTime);
      return result;
      
    } catch (error) {
      // Failure - record it and potentially open the circuit
      this.onFailure(error);
      throw error;
    }
  }

  /**
   * SUCCESS HANDLER
   * 
   * Called when service call succeeds
   */
  onSuccess(responseTime = 0) {
    this.stats.successCount++;
    this.failureCount = 0; // Reset failure count on success
    
    if (this.state === 'HALF_OPEN') {
      // Service has recovered, close the circuit
      this.setState('CLOSED');
      console.log(`✅ Circuit breaker for ${this.serviceName} CLOSED - service recovered (response: ${responseTime}ms)`);
    }
    
    // Log success for monitoring
    if (this.state === 'CLOSED') {
      console.log(`✅ ${this.serviceName} call succeeded (${responseTime}ms) - circuit remains CLOSED`);
    }
  }

  /**
   * FAILURE HANDLER
   * 
   * Called when service call fails
   */
  onFailure(error) {
    this.stats.failureCount++;
    this.failureCount++;
    this.lastFailureTime = Date.now();
    
    console.log(`❌ ${this.serviceName} call failed (${this.failureCount}/${this.failureThreshold}): ${error.message}`);
    
    // Check if we should open the circuit
    if (this.failureCount >= this.failureThreshold) {
      this.setState('OPEN');
      this.nextRetryTime = Date.now() + this.recoveryTimeout;
      this.stats.circuitOpenCount++;
      
      const retryIn = Math.round(this.recoveryTimeout / 1000);
      console.error(`🚨 Circuit breaker for ${this.serviceName} OPENED after ${this.failureCount} failures (retry in ${retryIn}s)`);
    }
  }

  /**
   * STATE MANAGEMENT
   */
  
  setState(newState) {
    if (this.state !== newState) {
      const previousState = this.state;
      this.state = newState;
      
      // Record state change for monitoring
      this.stats.stateHistory.push({
        from: previousState,
        to: newState,
        timestamp: new Date(),
        failureCount: this.failureCount,
        reason: this.getStateChangeReason(previousState, newState)
      });
      
      // Keep only last 10 state changes for memory efficiency
      if (this.stats.stateHistory.length > 10) {
        this.stats.stateHistory = this.stats.stateHistory.slice(-10);
      }
      
      this.stats.lastStateChange = new Date();
      
      console.log(`🔄 Circuit breaker for ${this.serviceName}: ${previousState} → ${newState}`);
    }
  }
  
  getStateChangeReason(from, to) {
    if (from === 'CLOSED' && to === 'OPEN') {
      return `failure_threshold_reached (${this.failureCount}/${this.failureThreshold})`;
    } else if (from === 'OPEN' && to === 'HALF_OPEN') {
      return 'recovery_timeout_elapsed';
    } else if (from === 'HALF_OPEN' && to === 'CLOSED') {
      return 'recovery_test_successful';
    } else if (from === 'HALF_OPEN' && to === 'OPEN') {
      return 'recovery_test_failed';
    }
    return 'unknown';
  }

  /**
   * MANUAL CONTROL METHODS
   */
  
  forceOpen() {
    this.setState('OPEN');
    this.nextRetryTime = Date.now() + this.recoveryTimeout;
    console.log(`🔧 Circuit breaker for ${this.serviceName} manually forced OPEN`);
  }
  
  forceClose() {
    this.setState('CLOSED');
    this.failureCount = 0;
    this.nextRetryTime = 0;
    console.log(`🔧 Circuit breaker for ${this.serviceName} manually forced CLOSED`);
  }
  
  reset() {
    this.setState('CLOSED');
    this.failureCount = 0;
    this.lastFailureTime = null;
    this.nextRetryTime = 0;
    
    // Reset stats but keep state history for analysis
    this.stats.totalRequests = 0;
    this.stats.successCount = 0;
    this.stats.failureCount = 0;
    this.stats.circuitOpenCount = 0;
    this.stats.lastStateChange = new Date();
    
    console.log(`🔄 Circuit breaker for ${this.serviceName} reset to initial state`);
  }

  /**
   * STATUS AND MONITORING
   */
  
  isOpen() {
    return this.state === 'OPEN';
  }
  
  isClosed() {
    return this.state === 'CLOSED';
  }
  
  isHalfOpen() {
    return this.state === 'HALF_OPEN';
  }
  
  getStatus() {
    const timeUntilRetry = this.state === 'OPEN' ? 
      Math.max(0, Math.round((this.nextRetryTime - Date.now()) / 1000)) : 0;
    
    return {
      serviceName: this.serviceName,
      state: this.state,
      failureCount: this.failureCount,
      failureThreshold: this.failureThreshold,
      timeUntilRetry: timeUntilRetry,
      lastFailureTime: this.lastFailureTime,
      stats: {
        ...this.stats,
        successRate: this.stats.totalRequests > 0 ? 
          Math.round((this.stats.successCount / this.stats.totalRequests) * 100) : 0,
        failureRate: this.stats.totalRequests > 0 ? 
          Math.round((this.stats.failureCount / this.stats.totalRequests) * 100) : 0
      },
      isHealthy: this.state === 'CLOSED' && this.failureCount < this.failureThreshold * 0.5,
      configuration: {
        failureThreshold: this.failureThreshold,
        recoveryTimeout: this.recoveryTimeout
      }
    };
  }
  
  getHealthScore() {
    if (this.stats.totalRequests === 0) return 100; // No data = assume healthy
    
    const successRate = (this.stats.successCount / this.stats.totalRequests) * 100;
    const stateHealthScore = {
      'CLOSED': 100,
      'HALF_OPEN': 50,
      'OPEN': 0
    }[this.state] || 0;
    
    // Combine success rate and state for overall health score
    return Math.round((successRate * 0.7) + (stateHealthScore * 0.3));
  }

  /**
   * CONFIGURATION UPDATES
   */
  
  updateConfiguration(newFailureThreshold, newRecoveryTimeout) {
    this.failureThreshold = newFailureThreshold;
    this.recoveryTimeout = newRecoveryTimeout;
    
    console.log(`🔧 Circuit breaker for ${this.serviceName} configuration updated: threshold=${newFailureThreshold}, timeout=${newRecoveryTimeout}ms`);
  }
}

module.exports = CircuitBreaker;
