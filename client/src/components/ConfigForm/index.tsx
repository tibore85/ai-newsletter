import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select } from '../ui/select';
import { Button } from '../ui/button';
import type { GenerateRequest, NewsletterType, ButtonStyle, SpacingDensity } from '../../../../shared/types';
import { generateTemplate } from '../../services/api';
import { useTemplateStore } from '../../store/templateStore';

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
  const { setTemplate, setGenerating, setErrors } = useTemplateStore();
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

  const handleProviderChange = (provider: AIProvider) => {
    const defaultModel = MODEL_OPTIONS[provider][0].value;
    setFormData({ 
      ...formData, 
      aiProvider: provider,
      aiModel: defaultModel,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.prompt || formData.prompt.length < 10) {
      setErrors(['Please provide a prompt with at least 10 characters']);
      return;
    }

    setIsLoading(true);
    setGenerating(true);
    setErrors([]);

    try {
      const response = await generateTemplate(formData as GenerateRequest);
      setTemplate(response);
    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'Failed to generate template']);
    } finally {
      setIsLoading(false);
      setGenerating(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Newsletter Configuration</CardTitle>
        <CardDescription>
          Define your newsletter type, brand styles, and content requirements
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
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

          {/* Newsletter Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Newsletter Type</Label>
            <Select
              id="type"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as NewsletterType })}
            >
              <option value="weekly">Weekly / Monthly Newsletter</option>
              <option value="product-update">Product Update</option>
              <option value="announcement">Announcement</option>
              <option value="promotional">Promotional / Marketing</option>
              <option value="content-digest">Content Digest</option>
              <option value="event-invitation">Event Invitation</option>
              <option value="transactional">Transactional</option>
            </Select>
          </div>

          {/* Prompt */}
          <div className="space-y-2">
            <Label htmlFor="prompt">Describe Your Newsletter *</Label>
            <Textarea
              id="prompt"
              placeholder="Example: Create a clean weekly newsletter for a SaaS company announcing new features and blog posts..."
              value={formData.prompt}
              onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
              rows={4}
              required
            />
          </div>

          {/* Brand Colors */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primaryColor">Primary Color</Label>
              <div className="flex gap-2">
                <Input
                  id="primaryColor"
                  type="color"
                  value={formData.brandStyles?.primaryColor}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      brandStyles: { ...formData.brandStyles!, primaryColor: e.target.value },
                    })
                  }
                  className="w-16 h-10 p-1"
                />
                <Input
                  type="text"
                  value={formData.brandStyles?.primaryColor}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      brandStyles: { ...formData.brandStyles!, primaryColor: e.target.value },
                    })
                  }
                  className="flex-1"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="secondaryColor">Secondary Color</Label>
              <div className="flex gap-2">
                <Input
                  id="secondaryColor"
                  type="color"
                  value={formData.brandStyles?.secondaryColor}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      brandStyles: { ...formData.brandStyles!, secondaryColor: e.target.value },
                    })
                  }
                  className="w-16 h-10 p-1"
                />
                <Input
                  type="text"
                  value={formData.brandStyles?.secondaryColor}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      brandStyles: { ...formData.brandStyles!, secondaryColor: e.target.value },
                    })
                  }
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          {/* Button Style & Spacing */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="buttonStyle">Button Style</Label>
              <Select
                id="buttonStyle"
                value={formData.brandStyles?.buttonStyle}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    brandStyles: { ...formData.brandStyles!, buttonStyle: e.target.value as ButtonStyle },
                  })
                }
              >
                <option value="rounded">Rounded</option>
                <option value="square">Square</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="spacing">Spacing Density</Label>
              <Select
                id="spacing"
                value={formData.brandStyles?.spacingDensity}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    brandStyles: { ...formData.brandStyles!, spacingDensity: e.target.value as SpacingDensity },
                  })
                }
              >
                <option value="compact">Compact</option>
                <option value="normal">Normal</option>
                <option value="spacious">Spacious</option>
              </Select>
            </div>
          </div>

          {/* Optional Fields */}
          <div className="space-y-2">
            <Label htmlFor="tone">Tone (optional)</Label>
            <Input
              id="tone"
              placeholder="e.g., Professional, Friendly, Casual"
              value={formData.tone}
              onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="audience">Target Audience (optional)</Label>
            <Input
              id="audience"
              placeholder="e.g., Existing customers, New subscribers"
              value={formData.audience}
              onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contentLength">Content Length</Label>
            <Select
              id="contentLength"
              value={formData.contentLength}
              onChange={(e) => setFormData({ ...formData, contentLength: e.target.value as 'short' | 'medium' | 'long' })}
            >
              <option value="short">Short</option>
              <option value="medium">Medium</option>
              <option value="long">Long</option>
            </Select>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Generating...' : 'Generate Newsletter'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
