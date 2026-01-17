'use client';

import { useState, KeyboardEvent } from 'react';
import { ArrowUp, StopCircle } from 'lucide-react';

interface MessageInputProps {
  onSend: (message: string) => void;
  onCancel?: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

export function MessageInput({ onSend, onCancel, isLoading, disabled }: MessageInputProps) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim() || isLoading || disabled) return;
    
    onSend(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="px-4 py-6 bg-transparent">
      <div className="max-w-3xl mx-auto">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? 'Configure o chatbot primeiro...' : 'Envie uma mensagem...'}
            disabled={isLoading || disabled}
            className="w-full px-5 py-4 pr-14 rounded-2xl border border-gray-200 dark:border-gray-700 
                     bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400
                     focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500/50
                     disabled:opacity-50 disabled:cursor-not-allowed shadow-sm
                     resize-none max-h-40 transition-all duration-200 overflow-hidden text-[15px]"
            style={{
              height: '56px',
            }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = '56px';
              target.style.height = Math.min(target.scrollHeight, 160) + 'px';
            }}
          />
          
          {isLoading && onCancel ? (
            <button
              onClick={onCancel}
              className="absolute right-3 bottom-3 p-2 rounded-lg bg-red-500 hover:bg-red-600 
                       text-white transition-colors
                       flex items-center justify-center"
              title="Parar resposta"
            >
              <StopCircle className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading || disabled}
              className="absolute right-3 bottom-3 p-2 rounded-lg bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100
                       text-white dark:text-gray-900 transition-colors
                       disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-gray-900 dark:disabled:hover:bg-white
                       flex items-center justify-center"
              title="Enviar (Enter)"
            >
              <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
