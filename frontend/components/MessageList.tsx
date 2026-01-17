'use client';

import { useEffect, useRef } from 'react';
import { Message } from '@/types/chat';
import { Bot, User, Sparkles } from 'lucide-react';
import clsx from 'clsx';
import { MarkdownRenderer } from './MarkdownRenderer';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll para a última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" strokeWidth={2} />
          </div>
          <h2 className="text-[24px] font-semibold mb-2 text-gray-900 dark:text-white">
            Como posso ajudar?
          </h2>
          <p className="text-[14px] text-gray-500 dark:text-gray-400">
            Envie uma mensagem para começar a conversar.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        
        {isLoading && (
          <div className="flex items-start gap-4 animate-slide-up">
            <div className="flex-1 pt-1">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

function MessageItem({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <div className={clsx(
      'flex items-start gap-4 animate-slide-up',
      isUser && 'flex-row-reverse'
    )}>
      <div
        className={clsx(
          'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
          isUser
            ? 'bg-gray-300 dark:bg-gray-700'
            : 'bg-gradient-to-br from-primary-500 to-primary-600'
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-gray-700 dark:text-gray-300" strokeWidth={2} />
        ) : (
          <Bot className="w-4 h-4 text-white" strokeWidth={2} />
        )}
      </div>

      <div className={clsx(
        'flex-1 min-w-0 pt-1',
        isUser && 'text-right'
      )}>
        <div className={clsx('mb-1', isUser && 'text-right')}>
          <span className="text-[13px] font-semibold text-gray-900 dark:text-white">
            {isUser ? 'Você' : 'Assistente'}
          </span>
        </div>
        
        <div className={clsx(
          'text-gray-900 dark:text-gray-100',
          isUser && 'flex justify-end'
        )}>
          {isUser ? (
            // Mensagens do usuário sem formatação especial
            <div className="whitespace-pre-wrap break-words text-[15px] leading-relaxed text-left max-w-[80%]">
              {message.content}
            </div>
          ) : (
            // Mensagens do assistente com Markdown
            <MarkdownRenderer
              content={message.content}
              className="prose prose-sm max-w-none dark:prose-invert 
                prose-p:text-[15px] prose-p:leading-relaxed prose-p:my-1.5 prose-p:text-gray-900 dark:prose-p:text-gray-100
                prose-headings:font-semibold prose-headings:text-gray-900 dark:prose-headings:text-white
                prose-code:text-[14px] prose-pre:bg-gray-100 dark:prose-pre:bg-gray-900
                prose-a:text-primary-600 dark:prose-a:text-primary-400"
            />
          )}
        </div>
      </div>
    </div>
  );
}
