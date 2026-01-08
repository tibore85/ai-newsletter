import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { useTemplateStore } from '../../store/templateStore';
import { WireframePreview } from '../WireframePreview';
import { Monitor, Smartphone } from 'lucide-react';

type ViewMode = 'desktop' | 'mobile';

export function PreviewPanel() {
  const { html, errors, isGenerating, selectedTemplate, showWireframe } = useTemplateStore();
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');

  const widthClass = viewMode === 'desktop' ? 'max-w-[600px]' : 'max-w-[375px]';

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle>
            {showWireframe && selectedTemplate ? 'Template Preview' : 'Live Preview'}
          </CardTitle>
          {!showWireframe && (
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'desktop' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('desktop')}
              >
                <Monitor className="w-4 h-4 mr-2" />
                Desktop
              </Button>
              <Button
                variant={viewMode === 'mobile' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('mobile')}
              >
                <Smartphone className="w-4 h-4 mr-2" />
                Mobile
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto p-6">
        {/* Show wireframe when template is selected and no HTML yet */}
        {showWireframe && selectedTemplate && !html && !isGenerating && (
          <WireframePreview template={selectedTemplate} />
        )}

        {isGenerating && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground">Generating your newsletter...</p>
            </div>
          </div>
        )}

        {!isGenerating && errors.length > 0 && (
          <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
            <p className="font-semibold">Errors:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              {errors.map((error, index) => (
                <li key={index} className="text-sm">{error}</li>
              ))}
            </ul>
          </div>
        )}

        {!isGenerating && !html && errors.length === 0 && !showWireframe && (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>Generate a newsletter to see the preview</p>
          </div>
        )}

        {!isGenerating && html && (
          <div className="flex justify-center">
            <div className={`${widthClass} w-full border rounded-lg overflow-hidden shadow-lg bg-white`}>
              <iframe
                srcDoc={html}
                className="w-full border-0"
                style={{ minHeight: '600px', height: '100%' }}
                title="Newsletter Preview"
                sandbox="allow-same-origin"
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
