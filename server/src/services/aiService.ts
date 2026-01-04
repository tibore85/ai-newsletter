import type { GenerateRequest } from '../../../shared/types.js';
import { createSystemPrompt, createUserPrompt } from '../prompts/systemPrompt.js';
import { createAIClient } from './ai/factory.js';
import type { AIMessage } from './ai/types.js';

export async function generateNewsletterTemplate(request: GenerateRequest): Promise<string> {
  try {
    const systemPrompt = createSystemPrompt();
    const userPrompt = createUserPrompt(
      request.type,
      request.prompt,
      request.brandStyles,
      request.tone,
      request.audience,
      request.contentLength
    );

    const messages: AIMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ];

    const aiClient = createAIClient(request.aiProvider, request.aiModel);
    const response = await aiClient.generate(messages);
    const mjmlContent = response.content;

    // Clean up any markdown code blocks if present
    let cleanedMJML = mjmlContent
      .replace(/```mjml\n?/g, '')
      .replace(/```xml\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    // Ensure it starts with <mjml>
    if (!cleanedMJML.startsWith('<mjml>')) {
      throw new Error('Generated content is not valid MJML');
    }

    return cleanedMJML;
  } catch (error) {
    console.error('AI generation error:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to generate newsletter template'
    );
  }
}
