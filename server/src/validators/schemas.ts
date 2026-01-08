import { z } from 'zod';

export const brandStylesSchema = z.object({
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'),
  secondaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'),
  fontFamily: z.string().optional(),
  buttonStyle: z.enum(['rounded', 'square']),
  spacingDensity: z.enum(['compact', 'normal', 'spacious']),
});

export const generateRequestSchema = z.object({
  type: z.enum([
    'weekly',
    'monthly',
    'product-update',
    'announcement',
    'promotional',
    'content-digest',
    'event-invitation',
    'transactional',
  ]),
  prompt: z.string().min(10, 'Prompt must be at least 10 characters'),
  brandStyles: brandStylesSchema,
  tone: z.string().optional(),
  audience: z.string().optional(),
  contentLength: z.enum(['short', 'medium', 'long']).optional(),
  aiProvider: z.enum(['openai', 'grok', 'gemini']).optional(),
  aiModel: z.string().optional(),
  templateId: z.string().optional(),
  templateData: z.any().optional(), // Template definition or field overrides
});

export const compileRequestSchema = z.object({
  mjml: z.string().min(1, 'MJML content is required'),
});
