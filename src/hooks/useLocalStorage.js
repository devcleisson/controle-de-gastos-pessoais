import { useEffect, useState } from "react";

/**
 * Hook genérico para sincronizar um estado do React com o localStorage.
 * Funciona como o useState normal, mas o valor persiste entre sessões
 * (só é perdido se o usuário limpar o cache/dados do site).
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch (err) {
      console.error(`Erro ao ler "${key}" do localStorage:`, err);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(`Erro ao salvar "${key}" no localStorage:`, err);
    }
  }, [key, value]);

  return [value, setValue];
}
