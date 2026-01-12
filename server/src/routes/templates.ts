import express, { Request, Response } from 'express';
import { generateRequestSchema, compileRequestSchema } from '../validators/schemas.js';
import { generateNewsletterTemplate } from '../services/aiService.js';
import { generateTemplateContent } from '../services/templateContentService.js';
import { compileMJML } from '../services/mjmlService.js';
import { renderTemplate } from '../services/templateRenderer.js';
import { getLatestRecipes } from '../services/rssFeedService.js';
import { generateDiamantZuckerNewsletter } from '../services/diamantNewsletterService.js';
import type { GenerateRequest, CompileRequest, TemplateDefinition } from '../../../shared/types.js';

const router = express.Router();

router.post('/generate', async (req: Request, res: Response) => {
  try {
    // Validate request
    const validatedData = generateRequestSchema.parse(req.body);
    
    console.log(`🤖 Generating newsletter with ${validatedData.aiProvider || 'default'} provider, model: ${validatedData.aiModel || 'default'}`);
    
    let mjml: string;
    
    // Check if this is template-based or custom generation
    if (validatedData.templateId && validatedData.templateData) {
      // Template-based: Use provided template and data
      console.log(`📋 Using template: ${validatedData.templateId}`);
      const template = validatedData.templateData as TemplateDefinition;
      
      // If templateData has a baseMjml, use it; otherwise generate content with AI
      if (template.baseMjml) {
        // Use AI to generate missing content fields
        const generatedContent = await generateTemplateContent(
          validatedData as GenerateRequest,
          template
        );
        
        // Merge generated content with any user-provided data
        const mergedData = {
          ...generatedContent,
          ...(validatedData.templateData as Record<string, any>),
        };
        
        // Render the template
        mjml = renderTemplate(template.baseMjml, mergedData);
      } else {
        throw new Error('Template baseMjml is required');
      }
    } else {
      // Custom generation: AI creates full MJML from scratch
      console.log(`✨ Custom AI generation`);
      mjml = await generateNewsletterTemplate(validatedData as GenerateRequest);
    }
    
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

// New endpoint for Diamant Zucker RSS-based newsletter
router.post('/generate-diamant', async (req: Request, res: Response) => {
  try {
    console.log('📰 Generating Diamant Zucker newsletter from RSS feeds');
    
    // Fetch latest recipes from both RSS feeds
    const { publicRecipes, communityRecipes } = await getLatestRecipes();
    
    console.log(`✓ Fetched ${publicRecipes.length} public recipes and ${communityRecipes.length} community recipes`);
    
    // Generate MJML with hardcoded template
    const mjml = generateDiamantZuckerNewsletter(publicRecipes, communityRecipes);
    
    // Compile to HTML
    const compiled = compileMJML(mjml);
    
    if (compiled.errors.length > 0) {
      console.warn('MJML compilation warnings:', compiled.errors);
    }
    
    res.json({
      mjml,
      html: compiled.html,
      errors: compiled.errors,
      recipes: {
        public: publicRecipes,
        community: communityRecipes,
      },
    });
  } catch (error) {
    console.error('Diamant newsletter generation error:', error);
    res.status(500).json({ 
      error: error instanceof Error ? error.message : 'Failed to generate Diamant newsletter' 
    });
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
