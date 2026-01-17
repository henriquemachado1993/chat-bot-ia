import { StreamChunk, MessageRole } from '@/types/chat';
import { AIConfig } from '@/types/config';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:5001';

export class APIError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'APIError';
  }
}

export type MessageForAPI = {
  role: MessageRole;
  content: string;
};

export async function* sendMessageStream(
  messages: MessageForAPI[],
  config: AIConfig,
  chatId?: string
): AsyncGenerator<string, void, unknown> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chatId: chatId || null,
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
      config,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Erro desconhecido' }));
    throw new APIError(response.status, error.message || 'Falha na requisição');
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('Stream não disponível');
  }

  const decoder = new TextDecoder();
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmedLine = line.trim();
        if (!trimmedLine) continue;
        
        if (trimmedLine.startsWith('data: ')) {
          const data = trimmedLine.slice(6).trim();
          
          if (data === '[DONE]') {
            return;
          }

          if (!data) continue;

          try {
            const chunk: StreamChunk = JSON.parse(data);
            if (chunk.content) {
              yield chunk.content;
            }
            if (chunk.done) {
              return;
            }
          } catch (e) {
            console.error('Erro ao parsear chunk:', e, 'Data:', data);
          }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}

export async function saveConfig(config: AIConfig): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/config`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(config),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Erro desconhecido' }));
    throw new APIError(response.status, error.message || 'Falha ao salvar configurações');
  }
}

export async function loadConfig(): Promise<AIConfig | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/config`);
    
    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (e) {
    console.error('Erro ao carregar configurações:', e);
    return null;
  }
}

export interface ChatHistoryItem {
  id: string;
  title: string;
  timestamp: string;
  messageCount: number;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: Array<{
    role: MessageRole;
    content: string;
  }>;
}

export async function getChatHistory(): Promise<ChatHistoryItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat/history`);
    
    if (!response.ok) {
      throw new APIError(response.status, 'Falha ao carregar histórico');
    }

    return await response.json();
  } catch (e) {
    console.error('Erro ao carregar histórico:', e);
    if (e instanceof APIError) {
      throw e;
    }
    throw new APIError(500, 'Erro ao carregar histórico');
  }
}

export async function getChat(id: string): Promise<ChatSession> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat/${id}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new APIError(404, 'Conversa não encontrada');
      }
      throw new APIError(response.status, 'Falha ao carregar conversa');
    }

    return await response.json();
  } catch (e) {
    console.error('Erro ao carregar conversa:', e);
    if (e instanceof APIError) {
      throw e;
    }
    throw new APIError(500, 'Erro ao carregar conversa');
  }
}

export async function deleteChat(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new APIError(404, 'Conversa não encontrada');
      }
      throw new APIError(response.status, 'Falha ao deletar conversa');
    }
  } catch (e) {
    console.error('Erro ao deletar conversa:', e);
    if (e instanceof APIError) {
      throw e;
    }
    throw new APIError(500, 'Erro ao deletar conversa');
  }
}

export interface ChatSessionResponse {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export async function createChatSession(): Promise<ChatSessionResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat/session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new APIError(response.status, 'Falha ao criar sessão');
    }

    return await response.json();
  } catch (e) {
    console.error('Erro ao criar sessão:', e);
    if (e instanceof APIError) {
      throw e;
    }
    throw new APIError(500, 'Erro ao criar sessão');
  }
}

export async function searchChatHistory(query: string): Promise<ChatHistoryItem[]> {
  try {
    const encodedQuery = encodeURIComponent(query);
    const response = await fetch(`${API_BASE_URL}/api/chat/history/search?q=${encodedQuery}`);
    
    if (!response.ok) {
      throw new APIError(response.status, 'Falha ao buscar histórico');
    }

    return await response.json();
  } catch (e) {
    console.error('Erro ao buscar histórico:', e);
    if (e instanceof APIError) {
      throw e;
    }
    throw new APIError(500, 'Erro ao buscar histórico');
  }
}