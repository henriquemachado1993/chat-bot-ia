'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import { ComponentPropsWithoutRef } from 'react';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={{
        // Customizar renderização de blocos de código
        code({ inline, className, children, ...props }: ComponentPropsWithoutRef<'code'> & { inline?: boolean }) {
          const match = /language-(\w+)/.exec(className || '');
          
          return !inline ? (
            <div className="relative group my-4">
              {match && (
                <div className="absolute top-0 right-0 px-3 py-1 text-xs font-mono text-gray-400 bg-gray-800 rounded-bl-lg rounded-tr-lg">
                  {match[1]}
                </div>
              )}
              <code
                className={`${className} block p-4 rounded-lg bg-gray-900 text-gray-100 overflow-x-auto text-sm`}
                {...props}
              >
                {children}
              </code>
            </div>
          ) : (
            <code
              className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-800 text-sm font-mono text-pink-600 dark:text-pink-400"
              {...props}
            >
              {children}
            </code>
          );
        },
        // Customizar links
        a({ children, href, ...props }) {
          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
              {...props}
            >
              {children}
            </a>
          );
        },
        // Customizar listas
        ul({ children, ...props }) {
          return (
            <ul className="list-disc list-inside space-y-1 my-2" {...props}>
              {children}
            </ul>
          );
        },
        ol({ children, ...props }) {
          return (
            <ol className="list-decimal list-inside space-y-1 my-2" {...props}>
              {children}
            </ol>
          );
        },
        // Customizar parágrafos
        p({ children, ...props }) {
          return (
            <p className="mb-3 last:mb-0 leading-relaxed" {...props}>
              {children}
            </p>
          );
        },
        // Customizar títulos
        h1({ children, ...props }) {
          return (
            <h1 className="text-2xl font-bold mt-4 mb-2" {...props}>
              {children}
            </h1>
          );
        },
        h2({ children, ...props }) {
          return (
            <h2 className="text-xl font-bold mt-3 mb-2" {...props}>
              {children}
            </h2>
          );
        },
        h3({ children, ...props }) {
          return (
            <h3 className="text-lg font-bold mt-2 mb-1" {...props}>
              {children}
            </h3>
          );
        },
        // Customizar blockquotes
        blockquote({ children, ...props }) {
          return (
            <blockquote
              className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic my-2"
              {...props}
            >
              {children}
            </blockquote>
          );
        },
        // Customizar tabelas
        table({ children, ...props }) {
          return (
            <div className="overflow-x-auto my-4">
              <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-600" {...props}>
                {children}
              </table>
            </div>
          );
        },
        th({ children, ...props }) {
          return (
            <th className="px-3 py-2 text-left text-sm font-semibold bg-gray-100 dark:bg-gray-800" {...props}>
              {children}
            </th>
          );
        },
        td({ children, ...props }) {
          return (
            <td className="px-3 py-2 text-sm border-t border-gray-200 dark:border-gray-700" {...props}>
              {children}
            </td>
          );
        },
        // Customizar separadores
        hr({ ...props }) {
          return <hr className="my-4 border-gray-300 dark:border-gray-600" {...props} />;
        },
      }}
    >
      {content}
    </ReactMarkdown>
    </div>
  );
}
