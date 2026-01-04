import { GoogleGenerativeAI } from '@google/generative-ai';
import type { AIClient, AIMessage, AIResponse } from './types.js';

export class GeminiClient implements AIClient {
  private client: GoogleGenerativeAI;
  private model: string;

  constructor(apiKey: string, model: string = 'gemini-2.5-flash') {
    this.client = new GoogleGenerativeAI(apiKey);
    this.model = model;
  }

  async generate(messages: AIMessage[]): Promise<AIResponse> {
    const model = this.client.getGenerativeModel({ model: this.model });

    // Gemini uses a different message format
    // Combine system and user messages into a single prompt
    const systemMessage = messages.find((m) => m.role === 'system')?.content || '';
    const userMessage = messages.find((m) => m.role === 'user')?.content || '';
    
    const prompt = systemMessage 
      ? `${systemMessage}\n\n${userMessage}`
      : userMessage;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const content = response.text();

    return { content };
  }
}
