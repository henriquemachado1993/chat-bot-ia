'use client';

import { Bot, Trash2 } from 'lucide-react';
import { AIProvider, PROVIDER_LABELS } from '@/types/config';

interface ChatHeaderProps {
  onOpenSettings: () => void;
  onClearHistory: () => void;
  currentProvider?: AIProvider;
  messageCount: number;
}

export function ChatHeader({
  onOpenSettings,
  onClearHistory,
  currentProvider,
  messageCount,
}: ChatHeaderProps) {
  return (
    <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-150 dark:border-gray-800 px-6 py-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-[12px] flex items-center justify-center shadow-sm">
            <Bot className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-[17px] font-semibold text-gray-900 dark:text-white tracking-tight">
              Chat IA
            </h1>
            {currentProvider && (
              <p className="text-[12px] text-gray-500 dark:text-gray-400 font-medium">
                {PROVIDER_LABELS[currentProvider]}
              </p>
            )}
          </div>
        </div>

        {messageCount > 0 && (
          <button
            onClick={onClearHistory}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 active:scale-95"
            title="Limpar conversa atual"
          >
            <Trash2 className="w-[18px] h-[18px] text-gray-600 dark:text-gray-400" strokeWidth={2} />
          </button>
        )}
      </div>
    </header>
  );
}
