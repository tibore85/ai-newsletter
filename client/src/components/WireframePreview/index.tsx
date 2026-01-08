import type { TemplateDefinition } from '../../../../shared/types';

interface WireframePreviewProps {
  template: TemplateDefinition;
}

export function WireframePreview({ template }: WireframePreviewProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-2xl w-full space-y-6">
        {/* Template Info */}
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">{template.name}</h2>
          <p className="text-slate-600">{template.description}</p>
          <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {template.category}
          </div>
        </div>

        {/* Wireframe Container */}
        <div className="bg-white rounded-lg shadow-2xl p-4 border-4 border-slate-200">
          <div className="relative">
            {/* Label */}
            <div className="absolute -top-3 left-4 bg-blue-500 text-white px-3 py-1 rounded text-xs font-bold">
              TEMPLATE STRUCTURE
            </div>
            
            {/* Wireframe SVG */}
            <div 
              className="w-full overflow-hidden rounded-lg bg-white"
              dangerouslySetInnerHTML={{ __html: template.wireframePreview }}
            />
          </div>
        </div>

        {/* Features List */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-3">Template Features</h3>
          <ul className="space-y-2">
            <li className="flex items-start">
              <span className="text-green-500 mr-2 text-xl">✓</span>
              <span className="text-slate-700">Responsive design for all devices</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 text-xl">✓</span>
              <span className="text-slate-700">Customizable colors and fonts</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 text-xl">✓</span>
              <span className="text-slate-700">Multiple content sections</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 text-xl">✓</span>
              <span className="text-slate-700">Social media integration</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 text-xl">✓</span>
              <span className="text-slate-700">Email-safe HTML output</span>
            </li>
          </ul>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Ready to customize?</h3>
          <p className="text-blue-50">
            Fill in the form with your content and brand colors, then click "Generate Newsletter" to create your customized version of this template.
          </p>
        </div>
      </div>
    </div>
  );
}
