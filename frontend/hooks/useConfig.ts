'use client';

import { useState, useEffect, useCallback } from 'react';
import { AIConfig, AIProvider, DEFAULT_CONFIGS } from '@/types/config';
import { saveConfig as saveConfigToBackend, loadConfig as loadConfigFromBackend } from '@/utils/api';

export function useConfig() {
  const [config, setConfig] = useState<AIConfig | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carrega configurações ao montar
  useEffect(() => {
    const loadConfig = async () => {
      try {
        // Carrega apenas do backend
        const backendConfig = await loadConfigFromBackend();
        
        if (backendConfig) {
          setConfig(backendConfig);
        } else {
          // Configuração padrão se não houver configuração no backend
          setConfig({
            provider: 'openai',
            ...DEFAULT_CONFIGS.openai,
          } as AIConfig);
        }
      } catch (error) {
        console.error('Erro ao carregar configuração do backend:', error);
        // Configuração padrão em caso de erro
        setConfig({
          provider: 'openai',
          ...DEFAULT_CONFIGS.openai,
        } as AIConfig);
      } finally {
        setIsLoaded(true);
      }
    };

    loadConfig();
  }, []);

  // Salva configurações
  const saveConfig = useCallback(async (newConfig: AIConfig) => {
    try {
      // Salva no backend
      await saveConfigToBackend(newConfig);
      
      // Atualiza estado local
      setConfig(newConfig);
    } catch (error) {
      console.error('Erro ao salvar configuração no backend:', error);
      
      // Re-throw o erro para que o componente possa tratá-lo
      throw error;
    }
  }, []);

  // Atualiza provider
  const updateProvider = useCallback(async (provider: AIProvider) => {
    const newConfig = {
      ...DEFAULT_CONFIGS[provider],
      provider,
      // Mantém API key se já existir
      apiKey: config?.provider === provider ? config.apiKey : '',
    } as AIConfig;
    
    await saveConfig(newConfig);
  }, [config, saveConfig]);

  // Atualiza campo específico
  const updateField = useCallback(async (field: keyof AIConfig, value: string) => {
    if (!config) return;
    
    const newConfig = {
      ...config,
      [field]: value,
    };
    
    await saveConfig(newConfig);
  }, [config, saveConfig]);

  // Verifica se a configuração está válida
  const isConfigValid = useCallback((): boolean => {
    if (!config) return false;
    
    // Ollama não precisa de API key
    if (config.provider === 'ollama') {
      return !!(config.endpoint && config.model);
    }
    
    // OpenAI e Azure precisam de API key
    return !!(config.apiKey && config.model);
  }, [config]);

  return {
    config,
    isLoaded,
    saveConfig,
    updateProvider,
    updateField,
    isConfigValid,
  };
}
