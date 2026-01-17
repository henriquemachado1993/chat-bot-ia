'use client';

import { WifiOff } from 'lucide-react';

interface BackendStatusBannerProps {
  isOnline: boolean | null;
  isChecking: boolean;
  onRetry?: () => void;
}

export function BackendStatusBanner({ isOnline, isChecking, onRetry }: BackendStatusBannerProps) {
  // Só mostra se estiver offline (não mostra enquanto está verificando pela primeira vez)
  if (isOnline === null || isOnline === true) {
    return null;
  }

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 max-w-2xl w-full mx-4">
      <div className="bg-orange-50 dark:bg-orange-900/90 backdrop-blur-xl border border-orange-200 dark:border-orange-800 rounded-2xl px-4 py-3 shadow-lg">
        <div className="flex items-start gap-3">
          <WifiOff className="w-5 h-5 text-orange-500 dark:text-orange-400 flex-shrink-0 mt-0.5" strokeWidth={2} />
          <div className="flex-1">
            <p className="text-[13px] font-semibold text-orange-800 dark:text-orange-200">
              Backend offline
            </p>
            <p className="text-[12px] text-orange-700 dark:text-orange-300 mt-0.5">
              Não é possível conectar ao servidor. Algumas funcionalidades podem estar indisponíveis.
            </p>
          </div>
          {onRetry && (
            <button
              onClick={onRetry}
              disabled={isChecking}
              className="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-[12px] font-semibold transition-colors shadow-sm"
            >
              {isChecking ? 'Verificando...' : 'Tentar novamente'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
