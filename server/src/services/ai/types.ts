export type AIProvider = 'openai' | 'grok' | 'gemini';

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  content: string;
}

export interface AIClient {
  generate(messages: AIMessage[]): Promise<AIResponse>;
}
