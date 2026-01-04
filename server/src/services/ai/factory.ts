import type { AIClient, AIProvider } from './types.js';
import { OpenAIClient } from './openai.js';
import { GeminiClient } from './gemini.js';
import { GrokClient } from './grok.js';

export function createAIClient(providerOverride?: AIProvider, modelOverride?: string): AIClient {
  const provider = providerOverride || (process.env.AI_PROVIDER as AIProvider) || 'gemini';

  switch (provider) {
    case 'openai': {
      const apiKey = process.env.OPENAI_API_KEY;
      const model = modelOverride || process.env.OPENAI_MODEL || 'gpt-4o';
      if (!apiKey) {
        throw new Error('OPENAI_API_KEY environment variable is not set');
      }
      return new OpenAIClient(apiKey, model);
    }

    case 'grok': {
      const apiKey = process.env.GROK_API_KEY;
      const model = modelOverride || process.env.GROK_MODEL || 'grok-beta';
      if (!apiKey) {
        throw new Error('GROK_API_KEY environment variable is not set');
      }
      return new GrokClient(apiKey, model);
    }

    case 'gemini': {
      const apiKey = process.env.GEMINI_API_KEY;
      const model = modelOverride || process.env.GEMINI_MODEL || 'gemini-2.5-flash';
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY environment variable is not set');
      }
      return new GeminiClient(apiKey, model);
    }

    default:
      throw new Error(`Unsupported AI provider: ${provider}`);
  }
}
