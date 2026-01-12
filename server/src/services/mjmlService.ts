import mjml2html from 'mjml';

export interface CompileResult {
  html: string;
  errors: string[];
}

export function compileMJML(mjmlString: string): CompileResult {
  try {
    const result = mjml2html(mjmlString, {
      validationLevel: 'soft',
      minify: false,
    });

    const errors = result.errors.map((err: any) => err.message);
    
    return {
      html: result.html,
      errors,
    };
  } catch (error) {
    return {
      html: '',
      errors: [error instanceof Error ? error.message : 'Unknown compilation error'],
    };
  }
}
