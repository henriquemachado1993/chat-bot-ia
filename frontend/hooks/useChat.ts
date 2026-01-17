'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Message, ChatState } from '@/types/chat';
import { AIConfig } from '@/types/config';
import { sendMessageStream, APIError } from '@/utils/api';

export function useChat(config: AIConfig | null) {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
  });
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  // Carrega mensagens de uma conversa específica
  const loadChat = useCallback((messages: Message[], chatId: string) => {
    setState(prev => ({ ...prev, messages }));
    setCurrentChatId(chatId);
  }, []);

  // Adiciona mensagem
  const addMessage = useCallback((role: 'user' | 'assistant', content: string) => {
    const newMessage: Message = {
      id: `${Date.now()}-${Math.random()}`,
      role,
      content,
      timestamp: new Date(),
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage],
    }));

    return newMessage;
  }, []);

  // Atualiza última mensagem (para streaming)
  const updateLastMessage = useCallback((content: string) => {
    setState(prev => {
      const messages = [...prev.messages];
      if (messages.length > 0) {
        messages[messages.length - 1] = {
          ...messages[messages.length - 1],
          content,
        };
      }
      return { ...prev, messages };
    });
  }, []);

  // Envia mensagem
  const sendMessage = useCallback(async (content: string) => {
    if (!config) {
      setState(prev => ({
        ...prev,
        error: 'Configuração não definida. Por favor, configure o chatbot primeiro.',
      }));
      return;
    }

    if (!content.trim()) return;

    // Cria nova sessão se não houver chatId
    let chatIdToUse = currentChatId;
    if (!chatIdToUse) {
      try {
        const { createChatSession } = await import('@/utils/api');
        const session = await createChatSession();
        chatIdToUse = session.id;
        setCurrentChatId(session.id);
      } catch (error) {
        console.error('Erro ao criar sessão:', error);
        // Continua mesmo se falhar ao criar sessão
      }
    }

    // Adiciona mensagem do usuário
    addMessage('user', content);

    // Cria placeholder para resposta do assistente
    const assistantMessage = addMessage('assistant', '');

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      let fullResponse = '';

      // Prepara mensagens para API (incluindo a nova mensagem do usuário)
      // Remove campos extras (id, timestamp) que o backend não espera
      const messagesForAPI = [
        ...state.messages.map(m => ({
          role: m.role,
          content: m.content,
        })),
        {
          role: 'user' as const,
          content,
        },
      ];

      for await (const chunk of sendMessageStream(messagesForAPI, config, chatIdToUse || undefined)) {
        fullResponse += chunk;
        updateLastMessage(fullResponse);
      }

      // Se não recebeu resposta, remove a mensagem vazia
      if (!fullResponse) {
        setState(prev => ({
          ...prev,
          messages: prev.messages.filter(m => m.id !== assistantMessage.id),
          error: 'Nenhuma resposta recebida do servidor',
        }));
      }
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      
      // Remove mensagem vazia do assistente
      setState(prev => ({
        ...prev,
        messages: prev.messages.filter(m => m.id !== assistantMessage.id),
        error: error instanceof APIError 
          ? error.message 
          : 'Erro ao comunicar com o servidor. Verifique se o backend está rodando.',
      }));
    } finally {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  }, [config, state.messages, addMessage, updateLastMessage]);

  // Limpa histórico
  const clearHistory = useCallback(() => {
    setState({
      messages: [],
      isLoading: false,
      error: null,
    });
    setCurrentChatId(null);
  }, []);

  // Inicia nova conversa
  const startNewChat = useCallback(() => {
    setState({
      messages: [],
      isLoading: false,
      error: null,
    });
    setCurrentChatId(null);
  }, []);

  // Cancela requisição em andamento
  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setState(prev => ({ ...prev, isLoading: false }));
  }, []);

  return {
    messages: state.messages,
    isLoading: state.isLoading,
    error: state.error,
    currentChatId,
    sendMessage,
    clearHistory,
    startNewChat,
    loadChat,
    cancelRequest,
  };
}
