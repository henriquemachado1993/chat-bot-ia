'use client';

import { useState, useEffect, useCallback } from 'react';
import { loadConfig } from '@/utils/api';

export function useBackendStatus() {
  const [isOnline, setIsOnline] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkBackendStatus = useCallback(async () => {
    setIsChecking(true);
    try {
      // Tenta fazer uma requisição simples ao backend
      await loadConfig();
      setIsOnline(true);
    } catch (error) {
      setIsOnline(false);
    } finally {
      setIsChecking(false);
    }
  }, []);

  // Verifica status ao montar
  useEffect(() => {
    checkBackendStatus();
  }, [checkBackendStatus]);

  // Verifica periodicamente (a cada 30 segundos)
  useEffect(() => {
    const interval = setInterval(() => {
      checkBackendStatus();
    }, 30000);

    return () => clearInterval(interval);
  }, [checkBackendStatus]);

  return {
    isOnline,
    isChecking,
    checkBackendStatus,
  };
}
