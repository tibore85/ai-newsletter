import type { GenerateRequest, TemplateDefinition } from '../../../shared/types.js';
import { createAIClient } from './ai/factory.js';
import type { AIMessage } from './ai/types.js';

export async function generateTemplateContent(
  request: GenerateRequest,
  template: TemplateDefinition
): Promise<Record<string, any>> {
  try {
    const systemPrompt = createTemplateContentSystemPrompt();
    const userPrompt = createTemplateContentUserPrompt(request, template);

    const messages: AIMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ];

    const aiClient = createAIClient(request.aiProvider, request.aiModel);
    const response = await aiClient.generate(messages);

    // Parse JSON response
    let jsonContent = response.content.trim();
    
    // Clean up markdown code blocks if present
    jsonContent = jsonContent
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    const contentData = JSON.parse(jsonContent);
    return contentData;
  } catch (error) {
    console.error('Template content generation error:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to generate template content'
    );
  }
}

function createTemplateContentSystemPrompt(): string {
  return `You are an expert content generator for email newsletters. Your task is to generate engaging, on-brand content to populate email template fields.

CRITICAL RULES:
1. Return ONLY valid JSON - no markdown, no explanations, no additional text
2. Generate content that matches the user's prompt, tone, and audience
3. Keep text concise and email-friendly (short paragraphs, scannable)
4. Suggest colors in hex format (e.g., #FF5733)
5. For URLs, use placeholder text like "https://example.com/..." if not specified
6. Make all content cohesive and on-brand
7. Use emojis sparingly and only when appropriate for the tone

Return a flat JSON object with field IDs as keys and generated content as values.`;
}

function createTemplateContentUserPrompt(
  request: GenerateRequest,
  template: TemplateDefinition
): string {
  const fields = template.customizableFields.map((field) => {
    return `  - ${field.id} (${field.type}): ${field.label}${field.placeholder ? ` - ${field.placeholder}` : ''}`;
  }).join('\n');

  return `Generate content for the "${template.name}" template based on this request:

PROMPT: ${request.prompt}

TEMPLATE FIELDS TO POPULATE:
${fields}

BRAND GUIDELINES:
- Primary Color: ${request.brandStyles.primaryColor}
- Secondary Color: ${request.brandStyles.secondaryColor}
- Font Family: ${request.brandStyles.fontFamily || 'Arial, sans-serif'}
- Button Style: ${request.brandStyles.buttonStyle}
${request.tone ? `- Tone: ${request.tone}` : ''}
${request.audience ? `- Target Audience: ${request.audience}` : ''}
${request.contentLength ? `- Content Length: ${request.contentLength}` : ''}

Generate engaging, relevant content for ALL fields. Return as JSON with field IDs as keys.

Example format:
{
  "newsletter_title": "Your Title Here",
  "main_headline": "Compelling Headline",
  "hero_text": "Engaging opening paragraph...",
  "primary_color": "#FF5733",
  ...
}`;
}
