'use client';

import { useState, useEffect } from 'react';
import { X, Check, AlertCircle, ChevronDown } from 'lucide-react';
import {
  AIProvider,
  AIConfig,
  PROVIDER_LABELS,
  MODEL_SUGGESTIONS,
  DEFAULT_CONFIGS,
} from '@/types/config';
import clsx from 'clsx';

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentConfig: AIConfig | null;
  onSave: (config: AIConfig) => Promise<void>;
}

export function ConfigModal({ isOpen, onClose, currentConfig, onSave }: ConfigModalProps) {
  const [provider, setProvider] = useState<AIProvider>('openai');
  const [apiKey, setApiKey] = useState('');
  const [endpoint, setEndpoint] = useState('');
  const [model, setModel] = useState('');
  const [showModelSuggestions, setShowModelSuggestions] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Carrega configuração atual ao abrir
  useEffect(() => {
    if (isOpen && currentConfig) {
      setProvider(currentConfig.provider);
      setApiKey(currentConfig.apiKey || '');
      setEndpoint(currentConfig.endpoint || '');
      setModel(currentConfig.model || '');
    }
  }, [isOpen, currentConfig]);

  // Atualiza campos ao mudar provider
  const handleProviderChange = (newProvider: AIProvider) => {
    setProvider(newProvider);
    const defaults = DEFAULT_CONFIGS[newProvider];
    setEndpoint(defaults.endpoint || '');
    setModel(defaults.model || '');
    // Mantém API key se for o mesmo provider
    if (newProvider !== provider) {
      setApiKey('');
    }
  };

  const handleSave = async () => {
    const config: AIConfig = {
      provider,
      apiKey,
      endpoint,
      model,
    };
    
    setIsSaving(true);
    setSaveError(null);
    
    try {
      await onSave(config);
      onClose();
    } catch (error) {
      console.error('Erro ao salvar configuração:', error);
      setSaveError(
        error instanceof Error 
          ? error.message 
          : 'Erro ao salvar configuração. Verifique se o backend está rodando.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const isValid = () => {
    if (!model) return false;
    
    if (provider === 'ollama') {
      return !!endpoint;
    }
    
    return !!apiKey;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-fade-in">
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl rounded-[24px] shadow-apple-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up border border-gray-200/50 dark:border-gray-700/50">
        {/* Header */}
        <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-gray-150 dark:border-gray-800">
          <h2 className="text-[26px] font-semibold text-gray-900 dark:text-white tracking-tight">
            Configurações
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 active:scale-95"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" strokeWidth={2} />
          </button>
        </div>

        {/* Body */}
        <div className="px-7 py-6 space-y-6">
          {/* Provider Selection */}
          <div>
            <label className="block text-[13px] font-semibold text-gray-700 dark:text-gray-300 mb-3 tracking-wide">
              PROVEDOR DE IA
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(Object.keys(PROVIDER_LABELS) as AIProvider[]).map((p) => (
                <button
                  key={p}
                  onClick={() => handleProviderChange(p)}
                  className={clsx(
                    'p-4 rounded-[16px] border-2 transition-all text-center active:scale-95',
                    provider === p
                      ? 'border-primary-500 bg-primary-500/10 dark:bg-primary-500/20 shadow-sm'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-850'
                  )}
                >
                  <div className="font-semibold text-[15px] text-gray-900 dark:text-white">
                    {PROVIDER_LABELS[p]}
                  </div>
                  {p === 'ollama' && (
                    <div className="text-[12px] text-gray-500 dark:text-gray-400 mt-1 font-medium">
                      Local
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* API Key */}
          {provider !== 'ollama' && (
            <div>
              <label className="block text-[13px] font-semibold text-gray-700 dark:text-gray-300 mb-2.5 tracking-wide">
                API KEY *
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={`Digite sua ${PROVIDER_LABELS[provider]} API key`}
                className="w-full px-4 py-3 rounded-[14px] border border-gray-200 dark:border-gray-700 
                         bg-white dark:bg-gray-850 text-gray-900 dark:text-white text-[15px]
                         placeholder:text-gray-400 shadow-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500
                         transition-all duration-200"
              />
              <p className="mt-2 text-[12px] text-gray-500 dark:text-gray-400 font-medium">
                Sua chave não será compartilhada e fica armazenada localmente
              </p>
            </div>
          )}

          {/* Endpoint */}
          {(provider === 'azure' || provider === 'ollama') && (
            <div>
              <label className="block text-[13px] font-semibold text-gray-700 dark:text-gray-300 mb-2.5 tracking-wide">
                ENDPOINT *
              </label>
              <input
                type="text"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                placeholder={
                  provider === 'azure'
                    ? 'https://your-resource.openai.azure.com'
                    : 'http://localhost:11434'
                }
                className="w-full px-4 py-3 rounded-[14px] border border-gray-200 dark:border-gray-700 
                         bg-white dark:bg-gray-850 text-gray-900 dark:text-white text-[15px]
                         placeholder:text-gray-400 shadow-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500
                         transition-all duration-200"
              />
            </div>
          )}

          {/* Model */}
          <div className="relative">
            <label className="block text-[13px] font-semibold text-gray-700 dark:text-gray-300 mb-2.5 tracking-wide">
              MODELO *
            </label>
            <div className="relative">
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                onFocus={() => setShowModelSuggestions(true)}
                placeholder={`Ex: ${MODEL_SUGGESTIONS[provider][0]}`}
                className="w-full px-4 py-3 pr-11 rounded-[14px] border border-gray-200 dark:border-gray-700 
                         bg-white dark:bg-gray-850 text-gray-900 dark:text-white text-[15px]
                         placeholder:text-gray-400 shadow-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500
                         transition-all duration-200"
              />
              <button
                onClick={() => setShowModelSuggestions(!showModelSuggestions)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <ChevronDown className={clsx(
                  'w-5 h-5 text-gray-400 transition-transform duration-200',
                  showModelSuggestions && 'rotate-180'
                )} strokeWidth={2} />
              </button>
            </div>

            {/* Model Suggestions */}
            {showModelSuggestions && (
              <div className="absolute z-10 w-full mt-2 bg-white/95 dark:bg-gray-850/95 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-[16px] shadow-apple animate-slide-up">
                <div className="p-2">
                  <div className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 px-3 py-2 tracking-wide">
                    MODELOS SUGERIDOS
                  </div>
                  {MODEL_SUGGESTIONS[provider].map((m) => (
                    <button
                      key={m}
                      onClick={() => {
                        setModel(m);
                        setShowModelSuggestions(false);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-[12px] hover:bg-gray-100 dark:hover:bg-gray-800 
                               text-gray-900 dark:text-white text-[15px] transition-all duration-200 active:scale-[0.98]"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="bg-blue-50/80 dark:bg-blue-900/20 backdrop-blur-sm border border-blue-200/50 dark:border-blue-800/50 rounded-[16px] p-4">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" strokeWidth={2} />
              <div className="text-[13px] text-blue-800 dark:text-blue-200">
                <p className="font-semibold mb-2">Dicas de configuração:</p>
                <ul className="list-disc list-inside space-y-1.5 text-blue-700 dark:text-blue-300 leading-relaxed">
                  {provider === 'ollama' ? (
                    <>
                      <li>Certifique-se de que o Ollama está rodando localmente</li>
                      <li>Execute <code className="bg-blue-100 dark:bg-blue-900/50 px-2 py-0.5 rounded-md font-mono text-[12px]">ollama serve</code> antes de usar</li>
                    </>
                  ) : provider === 'azure' ? (
                    <>
                      <li>Use o endpoint completo do Azure OpenAI</li>
                      <li>O modelo deve ser o deployment name, não o nome do modelo base</li>
                    </>
                  ) : (
                    <>
                      <li>Obtenha sua API key em platform.openai.com</li>
                      <li>Modelos mais recentes oferecem melhor performance</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {saveError && (
            <div className="bg-red-50/80 dark:bg-red-900/20 backdrop-blur-sm border border-red-200/50 dark:border-red-800/50 rounded-[16px] p-4">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" strokeWidth={2} />
                <div className="text-[13px] text-red-800 dark:text-red-200">
                  <p className="font-semibold mb-1.5">Erro ao salvar:</p>
                  <p className="leading-relaxed">{saveError}</p>
                  <p className="mt-2 text-red-700 dark:text-red-300 leading-relaxed">
                    A configuração foi salva localmente, mas não foi sincronizada com o backend.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-7 py-5 border-t border-gray-150 dark:border-gray-800">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-[12px] border border-gray-200 dark:border-gray-700 
                     text-gray-700 dark:text-gray-300 text-[15px] font-medium
                     hover:bg-gray-50 dark:hover:bg-gray-850 
                     transition-all duration-200 active:scale-95"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={!isValid() || isSaving}
            className="px-5 py-2.5 rounded-[12px] bg-primary-500 hover:bg-primary-600 
                     text-white text-[15px] font-semibold shadow-sm hover:shadow-md
                     transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                     disabled:hover:shadow-sm active:scale-95 disabled:active:scale-100
                     flex items-center gap-2"
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Salvando...
              </>
            ) : (
              <>
                <Check className="w-4 h-4" strokeWidth={2.5} />
                Salvar Configurações
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
