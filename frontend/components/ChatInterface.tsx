'use client';

import { useState, useEffect, useRef } from 'react';
import { useChat } from '@/hooks/useChat';
import { useConfig } from '@/hooks/useConfig';
import { useHistory } from '@/hooks/useHistory';
import { useBackendStatus } from '@/hooks/useBackendStatus';
import { Sidebar } from './Sidebar';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { ConfigModal } from './ConfigModal';
import { BackendStatusBanner } from './BackendStatusBanner';
import { AlertCircle } from 'lucide-react';
import { Message } from '@/types/chat';

export function ChatInterface() {
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const { config, isLoaded, saveConfig, isConfigValid } = useConfig();
  const { messages, isLoading, error, currentChatId, sendMessage, clearHistory, startNewChat, loadChat, cancelRequest } = useChat(config);
  const { loadChat: loadChatFromHistory, refreshHistory } = useHistory();
  const { isOnline, isChecking, checkBackendStatus } = useBackendStatus();

  const handleNewChat = () => {
    if (messages.length > 0) {
      if (confirm('Tem certeza que deseja iniciar uma nova conversa?')) {
        startNewChat();
      }
    } else {
      startNewChat();
    }
  };

  const handleSelectChat = async (chatId: string) => {
    try {
      const session = await loadChatFromHistory(chatId);
      if (session) {
        const loadedMessages: Message[] = session.messages.map((msg, index) => ({
          id: `${chatId}-${index}`,
          role: msg.role,
          content: msg.content,
          timestamp: new Date(session.updatedAt),
        }));
        loadChat(loadedMessages, chatId);
      }
    } catch (error) {
      console.error('Erro ao carregar conversa:', error);
    }
  };

  const handleDeleteChat = (chatId: string) => {
    if (currentChatId === chatId) {
      startNewChat();
    }
    refreshHistory();
  };

  // Atualiza histórico quando uma nova sessão é criada ou após mensagem ser processada
  const prevChatIdRef = useRef<string | null>(null);
  const prevIsLoadingRef = useRef<boolean | null>(null);
  
  useEffect(() => {
    // Quando currentChatId muda de null para um valor, significa que uma nova sessão foi criada
    if (prevChatIdRef.current === null && currentChatId !== null) {
      // Pequeno delay para garantir que o backend salvou a sessão
      setTimeout(() => {
        refreshHistory();
      }, 300);
    }
    prevChatIdRef.current = currentChatId;
  }, [currentChatId, refreshHistory]);

  useEffect(() => {
    // Quando isLoading muda de true para false e há um chatId, atualiza o histórico
    // Isso garante que o histórico seja atualizado após a primeira mensagem ser processada
    if (prevIsLoadingRef.current === true && !isLoading && currentChatId) {
      // Delay um pouco maior para garantir que o backend salvou a conversa com as mensagens
      setTimeout(() => {
        refreshHistory();
      }, 800);
    }
    prevIsLoadingRef.current = isLoading;
  }, [isLoading, currentChatId, refreshHistory]);

  // Mostra modal de config automaticamente se não estiver configurado
  const showConfigPrompt = isLoaded && !isConfigValid();

  return (
    <div className="h-screen flex bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <Sidebar
        onOpenSettings={() => setIsConfigOpen(true)}
        onNewChat={handleNewChat}
        currentChatId={currentChatId}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        currentProvider={config?.provider}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Backend Status Banner */}
        <BackendStatusBanner 
          isOnline={isOnline} 
          isChecking={isChecking}
          onRetry={checkBackendStatus}
        />

        {/* Error Banner */}
        {error && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 max-w-2xl w-full mx-4">
            <div className="bg-red-50 dark:bg-red-900/90 backdrop-blur-xl border border-red-200 dark:border-red-800 rounded-2xl px-4 py-3 shadow-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" strokeWidth={2} />
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-red-800 dark:text-red-200">
                    Erro ao processar mensagem
                  </p>
                  <p className="text-[12px] text-red-700 dark:text-red-300 mt-0.5">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Config Prompt */}
        {showConfigPrompt && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 max-w-2xl w-full mx-4">
            <div className="bg-yellow-50 dark:bg-yellow-900/90 backdrop-blur-xl border border-yellow-200 dark:border-yellow-800 rounded-2xl px-4 py-3 shadow-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-500 dark:text-yellow-400 flex-shrink-0 mt-0.5" strokeWidth={2} />
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-yellow-800 dark:text-yellow-200">
                    Configuração necessária
                  </p>
                  <p className="text-[12px] text-yellow-700 dark:text-yellow-300 mt-0.5">
                    Configure um provedor de IA antes de começar.
                  </p>
                </div>
                <button
                  onClick={() => setIsConfigOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white text-[12px] font-semibold transition-colors shadow-sm"
                >
                  Configurar
                </button>
              </div>
            </div>
          </div>
        )}

        <MessageList messages={messages} isLoading={isLoading} />

        <MessageInput
          onSend={sendMessage}
          onCancel={cancelRequest}
          isLoading={isLoading}
          disabled={!isConfigValid()}
        />
      </div>

      <ConfigModal
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        currentConfig={config}
        onSave={saveConfig}
      />
    </div>
  );
}
