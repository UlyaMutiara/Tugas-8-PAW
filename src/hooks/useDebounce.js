import { useEffect, useState } from 'react';

/**
 * Custom hook untuk menunda perubahan nilai (debounce) agar request API lebih hemat.
 * @template T
 * @param {T} value
 * @param {number} [delay=400]
 * @returns {T}
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
