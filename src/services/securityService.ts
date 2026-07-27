/**
 * Security Service for Max Fire Music v2.0
 * Provides input validation, sanitization, rate limiting, and credential masking.
 */

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

class SecurityService {
  private rateLimitStore: Map<string, { count: number; firstRequestTime: number }> = new Map();

  /**
   * Sanitizes input strings to prevent XSS and HTML injection
   */
  public sanitizeInput(input: string): string {
    if (!input) return '';
    return input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
      .trim();
  }

  /**
   * Validates email format strictly
   */
  public validateEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email.trim());
  }

  /**
   * Validates username rules (3-30 chars, alphanumeric + underscores)
   */
  public validateUsername(username: string): boolean {
    const usernameRegex = /^[a-zA-Z0-9_]{3,30}$/;
    return usernameRegex.test(username.trim());
  }

  /**
   * Validates song upload metadata
   */
  public validateSongMetadata(title: string, artistName: string, genre: string): { valid: boolean; error?: string } {
    if (!title || title.trim().length < 1) {
      return { valid: false, error: 'Song title is required' };
    }
    if (title.length > 120) {
      return { valid: false, error: 'Song title cannot exceed 120 characters' };
    }
    if (!artistName || artistName.trim().length < 1) {
      return { valid: false, error: 'Artist name is required' };
    }
    if (!genre) {
      return { valid: false, error: 'Genre must be selected' };
    }
    return { valid: true };
  }

  /**
   * Checks file extension and size constraints
   */
  public validateFileUpload(file: File, allowedTypes: string[], maxSizeBytes: number): { valid: boolean; error?: string } {
    if (!file) return { valid: false, error: 'No file provided' };

    const isTypeAllowed = allowedTypes.some(type => {
      if (type.endsWith('/*')) {
        const prefix = type.split('/')[0];
        return file.type.startsWith(`${prefix}/`);
      }
      return file.type === type;
    });

    if (!isTypeAllowed) {
      return { valid: false, error: `Invalid file type: ${file.type}. Allowed: ${allowedTypes.join(', ')}` };
    }

    if (file.size > maxSizeBytes) {
      const maxMb = (maxSizeBytes / (1024 * 1024)).toFixed(1);
      return { valid: false, error: `File size (${(file.size / (1024 * 1024)).toFixed(1)}MB) exceeds maximum limit of ${maxMb}MB` };
    }

    return { valid: true };
  }

  /**
   * Client-side sliding window rate limiter
   */
  public checkRateLimit(actionKey: string, config: RateLimitConfig = { maxRequests: 20, windowMs: 60000 }): boolean {
    const now = Date.now();
    const entry = this.rateLimitStore.get(actionKey);

    if (!entry) {
      this.rateLimitStore.set(actionKey, { count: 1, firstRequestTime: now });
      return true;
    }

    if (now - entry.firstRequestTime > config.windowMs) {
      // Window expired, reset
      this.rateLimitStore.set(actionKey, { count: 1, firstRequestTime: now });
      return true;
    }

    if (entry.count >= config.maxRequests) {
      return false; // Rate limit exceeded
    }

    entry.count += 1;
    return true;
  }

  /**
   * Mask sensitive credentials or secrets for display/logging
   */
  public maskSecret(secret: string): string {
    if (!secret || secret.length < 8) return '********';
    return `${secret.substring(0, 4)}...${secret.substring(secret.length - 4)}`;
  }
}

export const securityService = new SecurityService();
