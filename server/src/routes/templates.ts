import express, { Request, Response } from 'express';
import { generateRequestSchema, compileRequestSchema } from '../validators/schemas.js';
import { generateNewsletterTemplate } from '../services/aiService.js';
import { compileMJML } from '../services/mjmlService.js';
import type { GenerateRequest, CompileRequest } from '../../../shared/types.js';

const router = express.Router();

router.post('/generate', async (req: Request, res: Response) => {
  try {
    // Validate request
    const validatedData = generateRequestSchema.parse(req.body);
    
    console.log(`🤖 Generating newsletter with ${validatedData.aiProvider || 'default'} provider, model: ${validatedData.aiModel || 'default'}`);
    
    // Generate MJML
    const mjml = await generateNewsletterTemplate(validatedData as GenerateRequest);
    
    // Compile to HTML
    const compiled = compileMJML(mjml);
    
    if (compiled.errors.length > 0) {
      console.warn('MJML compilation warnings:', compiled.errors);
    }
    
    res.json({
      mjml,
      html: compiled.html,
      errors: compiled.errors,
    });
  } catch (error) {
    console.error('Generation error:', error);
    
    if (error instanceof Error && 'issues' in error) {
      // Zod validation error
      res.status(400).json({ error: 'Validation failed', details: error });
    } else {
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Failed to generate template' 
      });
    }
  }
});

router.post('/compile', async (req: Request, res: Response) => {
  try {
    const validatedData = compileRequestSchema.parse(req.body);
    const compiled = compileMJML(validatedData.mjml);
    
    res.json({
      html: compiled.html,
      errors: compiled.errors,
    });
  } catch (error) {
    console.error('Compilation error:', error);
    
    if (error instanceof Error && 'issues' in error) {
      res.status(400).json({ error: 'Validation failed', details: error });
    } else {
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Failed to compile MJML' 
      });
    }
  }
});

export default router;
