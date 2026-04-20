import { useState, useEffect, useCallback } from "react";
import { BALANCE_REFRESH_INTERVAL_MS } from "@/lib/constants";

interface Transaction {
  txHash: string;
  amount: number;
  amountUsd: number;
  timestamp: Date;
  confirmations: number;
  type: "in" | "out";
}

interface WalletBalance {
  address: string;
  cryptoType: "BTC" | "USDT";
  balanceCrypto: number;
  balanceUsd: number;
  transactionCount: number;
  lastUpdated: Date;
}

interface WalletData {
  balance: WalletBalance;
  transactions: Transaction[];
}

interface UseWalletBalanceResult {
  data: WalletData | null;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refresh: () => void;
}

export function useWalletBalance(
  address: string | null,
  cryptoType: "BTC" | "USDT" | null,
  autoRefresh = true
): UseWalletBalanceResult {
  const [data, setData] = useState<WalletData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchBalance = useCallback(
    async (isInitial = false) => {
      if (!address || !cryptoType) return;

      if (isInitial) {
        setIsLoading(true);
      } else {
        setIsRefreshing(true);
      }

      setError(null);

      try {
        const res = await fetch(
          `/api/wallet-balance?address=${encodeURIComponent(address)}&cryptoType=${cryptoType}`
        );
        const json = await res.json();

        if (json.success) {
          setData(json.data);
          setLastUpdated(new Date());
        } else {
          setError(json.error ?? "Failed to fetch balance");
        }
      } catch {
        setError("Network error. Retrying...");
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [address, cryptoType]
  );

  // Initial fetch
  useEffect(() => {
    fetchBalance(true);
  }, [fetchBalance]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(
      () => fetchBalance(false),
      BALANCE_REFRESH_INTERVAL_MS
    );
    return () => clearInterval(interval);
  }, [fetchBalance, autoRefresh]);

  return {
    data,
    isLoading,
    isRefreshing,
    error,
    lastUpdated,
    refresh: () => fetchBalance(false),
  };
}