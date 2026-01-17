export type AIProvider = 'openai' | 'azure' | 'ollama';

export interface AIConfig {
  provider: AIProvider;
  apiKey: string;
  endpoint: string;
  model: string;
}

export interface ConfigFormData {
  provider: AIProvider;
  apiKey: string;
  endpoint: string;
  model: string;
}

export const DEFAULT_CONFIGS: Record<AIProvider, Partial<AIConfig>> = {
  openai: {
    provider: 'openai',
    endpoint: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini',
    apiKey: '',
  },
  azure: {
    provider: 'azure',
    endpoint: '',
    model: '',
    apiKey: '',
  },
  ollama: {
    provider: 'ollama',
    endpoint: 'http://localhost:11434',
    model: 'phi3:mini',
    apiKey: '',
  },
};

export const PROVIDER_LABELS: Record<AIProvider, string> = {
  openai: 'OpenAI',
  azure: 'Azure OpenAI',
  ollama: 'Ollama (Local)',
};

export const MODEL_SUGGESTIONS: Record<AIProvider, string[]> = {
  openai: ['gpt-4o-mini', 'gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo'],
  azure: ['gpt-4', 'gpt-35-turbo'],
  ollama: ['phi3:mini', 'llama3:8b', 'mistral:7b', 'gemma:7b'],
};
