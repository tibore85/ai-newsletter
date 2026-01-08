/**
 * Simple template renderer that replaces {{variable}} placeholders with actual values
 */
export function renderTemplate(template: string, data: Record<string, any>): string {
  let rendered = template;
  
  // Replace simple variables like {{variable_name}}
  Object.keys(data).forEach((key) => {
    const value = data[key];
    const regex = new RegExp(`{{${key}}}`, 'g');
    rendered = rendered.replace(regex, String(value));
  });
  
  // Handle handlebars-style {{#each}} blocks (simplified version)
  // For now, just remove them as they require more complex logic
  rendered = rendered.replace(/{{#each\s+\w+}}[\s\S]*?{{\/each}}/g, '');
  
  // Remove any remaining unmatched placeholders
  rendered = rendered.replace(/{{[^}]+}}/g, '');
  
  return rendered;
}
