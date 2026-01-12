import type { GenerateRequest, GenerateResponse, CompileRequest, CompileResponse } from '../../../shared/types';

const API_BASE = '/api';

export async function generateTemplate(request: GenerateRequest): Promise<GenerateResponse> {
  const response = await fetch(`${API_BASE}/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to generate template');
  }

  return response.json();
}

export async function generateDiamantNewsletter(): Promise<GenerateResponse> {
  const response = await fetch(`${API_BASE}/generate-diamant`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to generate Diamant newsletter');
  }

  return response.json();
}

export async function compileTemplate(request: CompileRequest): Promise<CompileResponse> {
  const response = await fetch(`${API_BASE}/compile`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to compile template');
  }

  return response.json();
}
