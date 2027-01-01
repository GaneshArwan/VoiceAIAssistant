export function isSafeBaseUrl(url?: string): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    const protocol = parsed.protocol;
    if (protocol !== 'http:' && protocol !== 'https:') {
      return false;
    }
    const hostname = parsed.hostname;
    
    const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
    const isAwsMetadata = hostname === '169.254.169.254';
    const isPrivateIP = /^10\./.test(hostname) || 
                        /^192\.168\./.test(hostname) || 
                        /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(hostname);

    if (isLocalhost || isAwsMetadata || isPrivateIP) {
        return process.env.ALLOW_LOCAL_ENDPOINTS === 'true';
    }
    
    return true;
  } catch {
    return false;
  }
}

export function validateProviderConfig(
  config: unknown,
  validProviders: string[],
  requireApiKey = false
): { isValid: boolean; error?: string } {
  if (!config || typeof config !== 'object') {
    return { isValid: false, error: 'Config must be an object' };
  }
  const cfg = config as Record<string, unknown>;
  if (typeof cfg.provider !== 'string' || !validProviders.includes(cfg.provider)) {
    return { isValid: false, error: `Invalid provider: ${String(cfg.provider)}` };
  }
  if (requireApiKey && cfg.provider !== 'local' && cfg.provider !== 'google') {
    if (typeof cfg.apiKey !== 'string' || !cfg.apiKey.trim()) {
      return { isValid: false, error: `API key is required for provider: ${cfg.provider}` };
    }
  }
  if (cfg.apiKey && typeof cfg.apiKey !== 'string') {
    return { isValid: false, error: 'API key must be a string' };
  }
  if (cfg.model && typeof cfg.model !== 'string') {
    return { isValid: false, error: 'Model ID must be a string' };
  }
  if (cfg.baseURL) {
    if (typeof cfg.baseURL !== 'string') {
      return { isValid: false, error: 'Base URL must be a string' };
    }
    if (!isSafeBaseUrl(cfg.baseURL)) {
      return { isValid: false, error: 'Base URL violates security policy' };
    }
  }
  if (cfg.projectId && typeof cfg.projectId !== 'string') {
    return { isValid: false, error: 'Project ID must be a string' };
  }
  return { isValid: true };
}

export function sanitizeError(err: unknown): string {
  if (!err) return 'Unknown error';
  let message = err instanceof Error ? err.message : String(err);
  
  // Mask OpenAI API keys: sk-proj-... or sk-...
  message = message.replace(/sk-[a-zA-Z0-9_-]{20,}/g, '[REDACTED_API_KEY]');
  // Mask Gemini API keys: AIzaSy...
  message = message.replace(/AIzaSy[a-zA-Z0-9_-]{33}/g, '[REDACTED_API_KEY]');
  // Mask generic auth tokens / keys
  message = message.replace(/(?<=key[=:\s"'])[a-zA-Z0-9_-]{20,}/gi, '[REDACTED_API_KEY]');
  
  return message;
}

