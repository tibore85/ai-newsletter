export type NewsletterType =
  | 'weekly'
  | 'monthly'
  | 'product-update'
  | 'announcement'
  | 'promotional'
  | 'content-digest'
  | 'event-invitation'
  | 'transactional';

export type ButtonStyle = 'rounded' | 'square';
export type SpacingDensity = 'compact' | 'normal' | 'spacious';

export interface BrandStyles {
  primaryColor: string;
  secondaryColor: string;
  fontFamily?: string;
  buttonStyle: ButtonStyle;
  spacingDensity: SpacingDensity;
}

export interface GenerateRequest {
  type: NewsletterType;
  prompt: string;
  brandStyles: BrandStyles;
  tone?: string;
  audience?: string;
  contentLength?: 'short' | 'medium' | 'long';
  aiProvider?: 'openai' | 'grok' | 'gemini';
  aiModel?: string;
}

export interface GenerateResponse {
  mjml: string;
  html: string;
  sections?: string[];
}

export interface CompileRequest {
  mjml: string;
}

export interface CompileResponse {
  html: string;
  errors?: string[];
}
