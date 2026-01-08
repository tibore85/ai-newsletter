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

// Template types
export interface TemplateDefinition {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail?: string;
  wireframePreview: string; // SVG or HTML for wireframe
  baseMjml: string; // Base MJML template
  customizableFields: TemplateField[];
}

export interface TemplateField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'color' | 'image' | 'url' | 'select';
  placeholder?: string;
  defaultValue?: string;
  options?: string[]; // For select type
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
  // Template-based generation
  templateId?: string;
  templateData?: Record<string, any>;
}

export interface GenerateResponse {
  mjml: string;
  html: string;
  sections?: string[];
  errors?: string[];
}

export interface CompileRequest {
  mjml: string;
}

export interface CompileResponse {
  html: string;
  errors?: string[];
}
