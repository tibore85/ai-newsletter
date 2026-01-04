import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { useTemplateStore } from '../../store/templateStore';
import { Copy, Download, FileCode, FileText } from 'lucide-react';
import { useState } from 'react';

export function ExportOptions() {
  const { mjml, html } = useTemplateStore();
  const [copied, setCopied] = useState<'mjml' | 'html' | null>(null);

  const handleCopy = async (content: string, type: 'mjml' | 'html') => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const hasContent = mjml || html;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Export Options</CardTitle>
        <CardDescription>
          Download or copy your generated newsletter template
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* MJML Export */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <FileCode className="w-4 h-4" />
            MJML Template
          </h4>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopy(mjml, 'mjml')}
              disabled={!hasContent}
              className="flex-1"
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied === 'mjml' ? 'Copied!' : 'Copy MJML'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDownload(mjml, 'newsletter.mjml')}
              disabled={!hasContent}
              className="flex-1"
            >
              <Download className="w-4 h-4 mr-2" />
              Download MJML
            </Button>
          </div>
        </div>

        {/* HTML Export */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Compiled HTML
          </h4>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopy(html, 'html')}
              disabled={!hasContent}
              className="flex-1"
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied === 'html' ? 'Copied!' : 'Copy HTML'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDownload(html, 'newsletter.html')}
              disabled={!hasContent}
              className="flex-1"
            >
              <Download className="w-4 h-4 mr-2" />
              Download HTML
            </Button>
          </div>
        </div>

        {!hasContent && (
          <p className="text-sm text-muted-foreground text-center py-4">
            Generate a newsletter to enable export options
          </p>
        )}
      </CardContent>
    </Card>
  );
}
