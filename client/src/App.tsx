import { ConfigForm } from './components/ConfigForm';
import { PreviewPanel } from './components/PreviewPanel';
import { ExportOptions } from './components/ExportOptions';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-slate-900">
            AI Newsletter Builder
          </h1>
          <p className="text-slate-600">
            Choose a professional template and let AI generate your content
          </p>
        </header>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Configuration */}
          <div className="lg:col-span-1 space-y-6">
            <ConfigForm />
            <ExportOptions />
          </div>

          {/* Right Column: Preview */}
          <div className="lg:col-span-2">
            <PreviewPanel />
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-slate-500 pt-8">
          <p>Built with React, MJML, and OpenAI • Email-safe templates for all major clients</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
