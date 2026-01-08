import { create } from 'zustand';
import type { GenerateResponse, TemplateDefinition } from '../../../shared/types';

interface TemplateState {
  mjml: string;
  html: string;
  errors: string[];
  isGenerating: boolean;
  selectedTemplate: TemplateDefinition | null;
  templateData: Record<string, any>;
  showWireframe: boolean;
  setMjml: (mjml: string) => void;
  setHtml: (html: string) => void;
  setErrors: (errors: string[]) => void;
  setGenerating: (isGenerating: boolean) => void;
  setTemplate: (response: GenerateResponse) => void;
  setSelectedTemplate: (template: TemplateDefinition | null) => void;
  setTemplateData: (data: Record<string, any>) => void;
  updateTemplateField: (fieldId: string, value: any) => void;
  setShowWireframe: (show: boolean) => void;
  reset: () => void;
}

export const useTemplateStore = create<TemplateState>((set) => ({
  mjml: '',
  html: '',
  errors: [],
  isGenerating: false,
  selectedTemplate: null,
  templateData: {},
  showWireframe: false,
  setMjml: (mjml) => set({ mjml }),
  setHtml: (html) => set({ html }),
  setErrors: (errors) => set({ errors }),
  setGenerating: (isGenerating) => set({ isGenerating }),
  setTemplate: (response) =>
    set({
      mjml: response.mjml,
      html: response.html,
      errors: response.errors || [],
      isGenerating: false,
    }),
  setSelectedTemplate: (template) => 
    set({ 
      selectedTemplate: template,
      showWireframe: template !== null,
      templateData: {},
      mjml: '',
      html: '',
      errors: [],
    }),
  setTemplateData: (data) => set({ templateData: data }),
  updateTemplateField: (fieldId, value) =>
    set((state) => ({
      templateData: { ...state.templateData, [fieldId]: value },
    })),
  setShowWireframe: (show) => set({ showWireframe: show }),
  reset: () => set({ 
    mjml: '', 
    html: '', 
    errors: [], 
    isGenerating: false,
    selectedTemplate: null,
    templateData: {},
    showWireframe: false,
  }),
}));
