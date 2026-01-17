'use client';

import { useState } from 'react';
import { MessageSquare, Clock, Settings, ChevronLeft, Plus, Trash2, Search } from 'lucide-react';
import Image from 'next/image';
import { ThemeToggle } from './ThemeToggle';
import { AIProvider, PROVIDER_LABELS } from '@/types/config';
import { useHistory } from '@/hooks/useHistory';
import { SearchModal } from './SearchModal';
import clsx from 'clsx';

interface SidebarProps {
  onOpenSettings: () => void;
  currentChatId?: string | null;
  onNewChat: () => void;
  onSelectChat?: (chatId: string) => void;
  onDeleteChat?: (chatId: string) => void;
  currentProvider?: AIProvider;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({ 
  onOpenSettings, 
  currentChatId, 
  onNewChat,
  onSelectChat,
  onDeleteChat,
  currentProvider,
  isCollapsed = false,
  onToggleCollapse 
}: SidebarProps) {
  const { history, isLoading, removeChat } = useHistory();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  const handleDeleteChat = async (e: React.MouseEvent, chatId: string) => {
    e.stopPropagation();
    if (confirm('Tem certeza que deseja deletar esta conversa?')) {
      try {
        await removeChat(chatId);
        if (onDeleteChat) {
          onDeleteChat(chatId);
        }
      } catch (error) {
        console.error('Erro ao deletar conversa:', error);
      }
    }
  };

  if (isCollapsed) {
    return (
      <aside className="w-16 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col items-center py-4">
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors mb-4"
          title="Expandir sidebar"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400 rotate-180" />
        </button>
        
        <div className="flex-1 flex flex-col gap-2">
          <button
            onClick={onNewChat}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Nova conversa"
          >
            <Plus className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Buscar conversas"
          >
            <Search className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <button
          onClick={onOpenSettings}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Configurações"
        >
          <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </aside>
    );
  }

  return (
    <aside className="w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col">
      {/* Header com Logo e Collapse */}
      <div className="p-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center overflow-hidden">
            <Image 
              src="/images/logo.png" 
              alt="Logo" 
              width={36} 
              height={36}
              className="object-contain"
            />
          </div>
          <div>
            <h1 className="text-[15px] font-semibold text-gray-900 dark:text-white">
              Chat IA
            </h1>
          </div>
        </div>
        
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Recolher sidebar"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>
        )}
      </div>

      {/* Barra de Pesquisa e Novo Chat */}
      <div className="p-3 border-b border-gray-200 dark:border-gray-800 space-y-2">
        <button
          onClick={() => setIsSearchOpen(true)}
          className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-left flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
        >
          <Search className="w-4 h-4 text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300 flex-shrink-0" />
          <span className="text-[13px] text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300">
            Buscar conversas...
          </span>
        </button>
        <button
          onClick={onNewChat}
          className="w-full px-3 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium text-[13px] flex items-center justify-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Novo chat
        </button>
      </div>

      {/* Lista de Histórico */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="mb-3">
          <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 tracking-wider uppercase">
            Suas conversas
          </p>
        </div>
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-40 text-center px-4">
            <p className="text-[13px] text-gray-500 dark:text-gray-400">
              Carregando...
            </p>
          </div>
        ) : history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-center px-4">
            <MessageSquare className="w-10 h-10 text-gray-300 dark:text-gray-600 mb-3" />
            <p className="text-[13px] text-gray-500 dark:text-gray-400">
              Nenhuma conversa ainda
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {history.map((chat) => (
              <div
                key={chat.id}
                className={clsx(
                  'relative group/item',
                  currentChatId === chat.id
                    ? 'bg-gray-100 dark:bg-gray-800 rounded-lg'
                    : ''
                )}
              >
                <button
                  onClick={() => {
                    if (onSelectChat) {
                      onSelectChat(chat.id);
                    }
                  }}
                  className={clsx(
                    'w-full px-3 py-2.5 rounded-lg text-left transition-all',
                    currentChatId === chat.id
                      ? 'bg-gray-100 dark:bg-gray-800'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  )}
                >
                  <div className="flex items-start justify-between gap-2 pr-8">
                    <p className="text-[13px] font-medium text-gray-900 dark:text-white line-clamp-1 flex-1 min-w-0">
                      {chat.title}
                    </p>
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400 flex-shrink-0">
                      <Clock className="w-3 h-3" strokeWidth={2} />
                      <span>{formatTime(chat.timestamp)}</span>
                    </div>
                  </div>
                </button>
                {onDeleteChat && (
                  <button
                    onClick={(e) => handleDeleteChat(e, chat.id)}
                    className="absolute right-2 top-2 p-1.5 rounded-lg opacity-0 group-hover/item:opacity-100 hover:bg-red-100 dark:hover:bg-red-900/30 transition-opacity"
                    title="Deletar conversa"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-500 dark:text-red-400" strokeWidth={2} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer com Provider Info */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-800 space-y-2">
        {currentProvider && (
          <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-0.5">
                  Provedor
                </p>
                <p className="text-[13px] font-semibold text-gray-900 dark:text-white">
                  {PROVIDER_LABELS[currentProvider]}
                </p>
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full shadow-sm"></div>
            </div>
          </div>
        )}
        
        <div className="flex items-center gap-1">
          <button
            onClick={onOpenSettings}
            className="flex-1 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            title="Configurações"
          >
            <Settings className="w-4 h-4 text-gray-600 dark:text-gray-400" strokeWidth={2} />
            <span className="text-[13px] font-medium text-gray-700 dark:text-gray-300">
              Configurações
            </span>
          </button>
          
          <div className="flex-shrink-0">
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        history={history}
        onSelectChat={(chatId) => {
          if (onSelectChat) {
            onSelectChat(chatId);
          }
        }}
        onNewChat={onNewChat}
      />
    </aside>
  );
}
