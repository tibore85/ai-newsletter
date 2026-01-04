import type { NewsletterType, BrandStyles, SpacingDensity } from '../../../shared/types.js';

export function createSystemPrompt(): string {
  return `You are an expert MJML email template generator. Your ONLY job is to generate valid, production-ready MJML code for newsletter templates.

CRITICAL RULES:
1. Output ONLY valid MJML code - no explanations, no markdown formatting, no code blocks
2. Start with <mjml> and end with </mjml>
3. Use ONLY these MJML components: mj-section, mj-column, mj-text, mj-image, mj-button, mj-divider, mj-spacer
4. NO custom CSS unless absolutely necessary
5. NO JavaScript
6. NO external fonts unless explicitly requested
7. Use inline styles via MJML attributes only
8. Keep layouts simple and email-client safe
9. Include proper comments for sections
10. Always include header, main content sections, and footer

Email-safe practices:
- Max width: 600px
- Use tables for layout (MJML handles this)
- Avoid flexbox, grid, position: fixed
- Use web-safe fonts by default
- Test-friendly color contrast
- Include alt text for images
- Use proper spacing with mj-spacer

Section structure should include:
- Header (logo area)
- Hero section (main message)
- Content sections (2-4 blocks)
- CTA button
- Footer (with unsubscribe placeholder)`;
}

export function createUserPrompt(
  type: NewsletterType,
  prompt: string,
  brandStyles: BrandStyles,
  tone?: string,
  audience?: string,
  contentLength?: string
): string {
  const spacingMap: Record<SpacingDensity, { section: string; text: string }> = {
    compact: { section: '10px', text: '5px' },
    normal: { section: '20px', text: '10px' },
    spacious: { section: '40px', text: '20px' },
  };

  const spacing = spacingMap[brandStyles.spacingDensity];

  return `Generate a ${type} newsletter template with the following requirements:

USER REQUEST: ${prompt}

BRAND STYLES:
- Primary Color: ${brandStyles.primaryColor}
- Secondary Color: ${brandStyles.secondaryColor}
- Font Family: ${brandStyles.fontFamily || 'Arial, sans-serif'}
- Button Style: ${brandStyles.buttonStyle} corners
- Spacing: ${brandStyles.spacingDensity} (use ${spacing.section} for sections, ${spacing.text} for text blocks)

${tone ? `TONE: ${tone}` : ''}
${audience ? `AUDIENCE: ${audience}` : ''}
${contentLength ? `CONTENT LENGTH: ${contentLength}` : ''}

TEMPLATE REQUIREMENTS FOR ${type.toUpperCase()}:
${getTemplateRequirements(type)}

Remember: Output ONLY the MJML code, starting with <mjml> tag. No explanations.`;
}

function getTemplateRequirements(type: NewsletterType): string {
  const requirements: Record<NewsletterType, string> = {
    weekly: `- Header with newsletter title
- Brief greeting section
- 3-4 content blocks (articles/updates)
- Each block should have: title, short description, "Read more" link
- CTA button at the end
- Footer with social links placeholder and unsubscribe`,

    monthly: `- Header with month/year
- Executive summary section
- 4-5 major highlights with icons or images
- Stats or achievements section
- CTA for feedback or engagement
- Footer with full contact info`,

    'product-update': `- Header with product name
- "What's New" hero section
- 2-3 feature highlights with descriptions
- Screenshot or image placeholders
- CTA to try new features
- Footer with support links`,

    announcement: `- Eye-catching header
- Main announcement in hero section (large text)
- Supporting details in 1-2 sections
- Strong single CTA
- Footer minimal`,

    promotional: `- Bold header with offer/discount
- Hero image placeholder
- Benefits/features list (3-4 points)
- Urgency element (time-limited offer)
- Prominent CTA button
- Terms/conditions in footer`,

    'content-digest': `- Clean header
- "In this digest" summary
- 5-6 content items with thumbnails
- Each item: image, title, excerpt, link
- "View all" CTA
- Footer with preferences link`,

    'event-invitation': `- Event name in header
- Date, time, location in hero section
- Event description
- Speaker/agenda highlights
- RSVP button (prominent)
- Add to calendar link
- Footer with event details`,

    transactional: `- Simple clean header
- Transaction summary in clear format
- Key information (order number, date, amount)
- Action items if any
- Support contact information
- Minimal footer`,
  };

  return requirements[type];
}
