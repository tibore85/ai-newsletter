import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select } from '../ui/select';
import { Button } from '../ui/button';
import { TemplateFieldEditor } from '../TemplateFieldEditor';
import type { GenerateRequest } from '../../../../shared/types';
import { generateTemplate, generateDiamantNewsletter } from '../../services/api';
import { useTemplateStore } from '../../store/templateStore';
import { TEMPLATES } from '../../data/templates';

type AIProvider = 'openai' | 'grok' | 'gemini';

const MODEL_OPTIONS: Record<AIProvider, Array<{ value: string; label: string; description?: string }>> = {
  openai: [
    { value: 'gpt-4o', label: 'GPT-4o', description: 'Latest GPT-4 (Most capable)' },
    { value: 'gpt-4o-mini', label: 'GPT-4o Mini', description: 'Faster & cheaper' },
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo', description: 'Fast & affordable' },
  ],
  grok: [
    { value: 'grok-beta', label: 'Grok Beta', description: 'Latest Grok model' },
  ],
  gemini: [
    { value: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash', description: 'Best price-performance (Free)' },
    { value: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro', description: 'Advanced reasoning' },
  ],
};

export function ConfigForm() {
  const { setTemplate, setGenerating, setErrors, selectedTemplate, setSelectedTemplate, templateData, updateTemplateField } = useTemplateStore();
  const [formData, setFormData] = useState<Partial<GenerateRequest>>({
    type: 'weekly',
    prompt: '',
    brandStyles: {
      primaryColor: '#0055FF',
      secondaryColor: '#00AAFF',
      fontFamily: 'Arial, sans-serif',
      buttonStyle: 'rounded',
      spacingDensity: 'normal',
    },
    tone: '',
    audience: '',
    contentLength: 'medium',
    aiProvider: 'gemini',
    aiModel: 'gemini-2.5-flash',
  });

  const [isLoading, setIsLoading] = useState(false);

  const currentModels = MODEL_OPTIONS[formData.aiProvider as AIProvider] || MODEL_OPTIONS.gemini;

  // Auto-select first template on mount
  useEffect(() => {
    if (!selectedTemplate && TEMPLATES.length > 0) {
      setSelectedTemplate(TEMPLATES[0]);
    }
  }, [selectedTemplate, setSelectedTemplate]);

  const handleProviderChange = (provider: AIProvider) => {
    const defaultModel = MODEL_OPTIONS[provider][0].value;
    setFormData({ 
      ...formData, 
      aiProvider: provider,
      aiModel: defaultModel,
    });
  };

  const handleTemplateSelect = (templateId: string) => {
    const template = TEMPLATES.find((t) => t.id === templateId);
    if (template) {
      setSelectedTemplate(template);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedTemplate) {
      setErrors(['Please select a template']);
      return;
    }
    
    if (!formData.prompt || formData.prompt.length < 10) {
      setErrors(['Please provide a prompt with at least 10 characters']);
      return;
    }

    setIsLoading(true);
    setGenerating(true);
    setErrors([]);

    try {
      const requestData: GenerateRequest = {
        ...formData,
        templateId: selectedTemplate.id,
        templateData: { ...selectedTemplate, ...templateData },
      } as GenerateRequest;
      
      const response = await generateTemplate(requestData);
      setTemplate(response);
    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'Failed to generate template']);
    } finally {
      setIsLoading(false);
      setGenerating(false);
    }
  };

  const handleDiamantNewsletter = async () => {
    setIsLoading(true);
    setGenerating(true);
    setErrors([]);
    setSelectedTemplate(null);

    try {
      const response = await generateDiamantNewsletter();
      setTemplate(response);
    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'Failed to generate Diamant newsletter']);
    } finally {
      setIsLoading(false);
      setGenerating(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Newsletter Template Builder</CardTitle>
        <CardDescription>
          Choose a template and AI will generate professional content for you
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Quick Generate Button for Diamant Newsletter */}
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">🚀 Quick Generate: Diamant Zucker Newsletter</h3>
          <p className="text-sm text-blue-800 mb-3">
            Generate a ready-to-send newsletter with latest recipes from RSS feeds (no configuration needed)
          </p>
          <Button 
            type="button" 
            onClick={handleDiamantNewsletter} 
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {isLoading ? 'Generating...' : '✨ Generate Diamant Newsletter Now'}
          </Button>
        </div>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-500">or customize with AI</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Template Selection */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">📋 Choose Template</Label>
            <div className="grid grid-cols-1 gap-3">
              {TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => handleTemplateSelect(template.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedTemplate?.id === template.id
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">{template.name}</h3>
                      <p className="text-sm text-slate-600 mt-1">{template.description}</p>
                      <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {template.category}
                      </span>
                    </div>
                    {selectedTemplate?.id === template.id && (
                      <div className="ml-3 text-blue-500 text-xl">✓</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* AI Provider Selection */}
          <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-700">AI Configuration</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="aiProvider">AI Provider</Label>
                <Select
                  id="aiProvider"
                  value={formData.aiProvider}
                  onChange={(e) => handleProviderChange(e.target.value as AIProvider)}
                >
                  <option value="gemini">🌟 Gemini (Free)</option>
                  <option value="openai">OpenAI</option>
                  <option value="grok">Grok (X.ai)</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="aiModel">Model</Label>
                <Select
                  id="aiModel"
                  value={formData.aiModel}
                  onChange={(e) => setFormData({ ...formData, aiModel: e.target.value })}
                >
                  {currentModels.map((model) => (
                    <option key={model.value} value={model.value}>
                      {model.label}
                      {model.description ? ` - ${model.description}` : ''}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          </div>

          {/* Prompt */}
          <div className="space-y-2">
            <Label htmlFor="prompt">Describe your newsletter content *</Label>
            <Textarea
              id="prompt"
              placeholder="Example: Create a Valentine's Day recipe newsletter with 3 romantic desserts, warm colors, and friendly tone..."
              value={formData.prompt}
              onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
              rows={4}
              required
            />
            <p className="text-sm text-slate-600">
              💡 AI will generate engaging content for all template fields based on your description
            </p>
          </div>

          {/* AI Content Generation Info */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-purple-900 mb-2">🤖 AI-Powered Content Generation</h3>
            <p className="text-sm text-purple-800">
              Click "Generate Newsletter" and AI will automatically create all content for your selected template.
            </p>
          </div>

          {/* Optional: Manual Template Field Overrides */}
          {selectedTemplate && (
            <details className="space-y-4">
              <summary className="cursor-pointer text-sm font-semibold text-slate-700 hover:text-slate-900">
                ⚙️ Advanced: Manually override specific fields (optional)
              </summary>
              <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <TemplateFieldEditor
                  fields={selectedTemplate.customizableFields}
                  values={templateData}
                  onChange={updateTemplateField}
                />
              </div>
            </details>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Generating...' : 'Generate Newsletter'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
