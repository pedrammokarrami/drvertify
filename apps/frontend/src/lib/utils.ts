/**
 * Utility function to extract meaningful error messages from API responses
 * Handles various error response formats from different APIs
 */
export interface ApiError {
  response?: {
    data?: {
      detail?: string;
      message?: string;
      error?: string;
      errors?: Array<{
        msg?: string;
        message?: string;
        loc?: string[];
      }> | Record<string, string>;
    };
  };
  code?: string;
  message?: string;
}

export function extractApiError(error: ApiError): string {
  // Handle axios error structure
  if (error?.response?.data) {
    const data = error.response.data;
    
    // Try different error message formats in order of preference
    if (typeof data.detail === 'string') {
      return data.detail;
    }
    
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const firstError = data.errors[0];
      if (typeof firstError.msg === 'string') {
        return firstError.msg;
      }
      if (typeof firstError.message === 'string') {
        return firstError.message;
      }
    }
    
    if (typeof data.message === 'string') {
      return data.message;
    }
    
    if (typeof data.error === 'string') {
      return data.error;
    }
    
    // For validation errors, try to extract field-specific messages
    if (data.errors && typeof data.errors === 'object') {
      const errorMessages = Object.values(data.errors).filter(msg => typeof msg === 'string');
      if (errorMessages.length > 0) {
        return errorMessages[0] as string;
      }
    }
  }
  
  // Handle network errors
  if (error?.code === 'NETWORK_ERROR' || error?.message?.includes('Network Error')) {
    return 'Network connection failed. Please check your internet connection.';
  }
  
  // Handle timeout errors
  if (error?.code === 'ECONNABORTED' || error?.message?.includes('timeout')) {
    return 'Request timed out. Please try again.';
  }
  
  // Fallback to error message or generic message
  if (typeof error?.message === 'string') {
    return error.message;
  }
  
  // Last resort: return a generic error message
  return 'An unexpected error occurred. Please try again.';
}

/**
 * Validates email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates password strength
 */
export function validatePassword(password: string): { isValid: boolean; message?: string } {
  if (password.length < 8) {
    return { isValid: false, message: 'Password must be at least 8 characters long' };
  }
  
  if (!/(?=.*[a-z])/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one lowercase letter' };
  }
  
  if (!/(?=.*[A-Z])/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one uppercase letter' };
  }
  
  if (!/(?=.*\d)/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one number' };
  }
  
  return { isValid: true };
}