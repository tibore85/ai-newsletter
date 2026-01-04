import { create } from 'zustand';
import type { GenerateRequest, GenerateResponse } from '../../../shared/types';

interface TemplateState {
  mjml: string;
  html: string;
  errors: string[];
  isGenerating: boolean;
  setMjml: (mjml: string) => void;
  setHtml: (html: string) => void;
  setErrors: (errors: string[]) => void;
  setGenerating: (isGenerating: boolean) => void;
  setTemplate: (response: GenerateResponse) => void;
  reset: () => void;
}

export const useTemplateStore = create<TemplateState>((set) => ({
  mjml: '',
  html: '',
  errors: [],
  isGenerating: false,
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
  reset: () => set({ mjml: '', html: '', errors: [], isGenerating: false }),
}));
