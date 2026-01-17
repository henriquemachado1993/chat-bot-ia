'use client';

import { useState, useCallback, useEffect } from 'react';
import { getChatHistory, getChat, deleteChat, ChatHistoryItem, ChatSession, APIError } from '@/utils/api';

export interface ChatHistory extends Omit<ChatHistoryItem, 'timestamp'> {
  timestamp: Date;
}

export function useHistory() {
  const [history, setHistory] = useState<ChatHistory[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const items = await getChatHistory();
      setHistory(items.map(item => ({
        ...item,
        timestamp: new Date(item.timestamp),
      })));
    } catch (e) {
      const errorMessage = e instanceof APIError 
        ? e.message 
        : 'Erro ao carregar histórico';
      setError(errorMessage);
      console.error('Erro ao carregar histórico:', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadChat = useCallback(async (id: string): Promise<ChatSession | null> => {
    try {
      const session = await getChat(id);
      return session;
    } catch (e) {
      const errorMessage = e instanceof APIError 
        ? e.message 
        : 'Erro ao carregar conversa';
      setError(errorMessage);
      console.error('Erro ao carregar conversa:', e);
      return null;
    }
  }, []);

  const removeChat = useCallback(async (id: string) => {
    try {
      await deleteChat(id);
      setHistory(prev => prev.filter(h => h.id !== id));
    } catch (e) {
      const errorMessage = e instanceof APIError 
        ? e.message 
        : 'Erro ao deletar conversa';
      setError(errorMessage);
      console.error('Erro ao deletar conversa:', e);
      throw e;
    }
  }, []);

  const refreshHistory = useCallback(() => {
    loadHistory();
  }, [loadHistory]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return {
    history,
    isLoading,
    error,
    loadChat,
    removeChat,
    refreshHistory,
  };
}
