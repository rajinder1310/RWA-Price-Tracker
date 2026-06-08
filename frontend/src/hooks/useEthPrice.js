import { useState, useEffect, useRef, useCallback } from 'react';

const API_URL = '/api/eth-price';
const POLL_INTERVAL_MS = 10000; // 10 seconds

/**
 * Custom hook to poll ETH price from backend every 10 seconds.
 * Returns { price, lastUpdated, up, change24h, loading, error }
 */
export default function useEthPrice() {
  const [data, setData] = useState({
    price: null,
    lastUpdated: null,
    up: true,
    change24h: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err) {
      console.error('[useEthPrice] Fetch failed:', err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial fetch
    fetchPrice();

    // Poll every 10 seconds
    intervalRef.current = setInterval(fetchPrice, POLL_INTERVAL_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchPrice]);

  return { ...data, loading, error };
}
