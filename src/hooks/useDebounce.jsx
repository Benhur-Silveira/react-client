import { useState, useEffect } from "react";

/**
 * Retorna um valor "debounced" — só atualiza após `delay` ms sem novas chamadas.
 *
 * @template T
 * @param {T} value  Valor reativo a ser observado
 * @param {number} delay  Tempo de espera em ms (padrão: 300)
 * @returns {T}
 *
 * @example
 * const debouncedSearch = useDebounce(search, 400);
 *
 * useEffect(() => {
 *   fetchData(debouncedSearch);
 * }, [debouncedSearch]);
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cancela o timer se o value mudar antes do delay
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
