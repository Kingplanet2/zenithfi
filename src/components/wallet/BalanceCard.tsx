"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { RefreshCw, TrendingUp, Wallet } from "lucide-react";
import { formatCrypto, formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface BalanceCardProps {
  balanceCrypto: number;
  balanceUsd: number;
  cryptoType: "BTC" | "USDT";
  isRefreshing: boolean;
  lastUpdated: Date | null;
  onRefresh: () => void;
  hasPayment: boolean;
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value === 0) return;
    let start = 0;
    const duration = 1500;
    const step = 16;
    const increment = value / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, step);

    return () => clearInterval(timer);
  }, [value]);

  return <>{display.toFixed(2)}</>;
}

export default function BalanceCard({
  balanceCrypto,
  balanceUsd,
  cryptoType,
  isRefreshing,
  lastUpdated,
  onRefresh,
  hasPayment,
}: BalanceCardProps) {
  return (
    <div className="relative p-6 rounded-2xl border border-white/10 bg-navy-card overflow-hidden">
      {/* Background glow when payment detected */}
      {hasPayment && (
        <div className="absolute inset-0 bg-success/5 pointer-events-none" />
      )}

      {/* Gold glow orb */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-muted" />
            <span className="text-muted text-sm">
              Live Wallet Balance
            </span>
          </div>
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
          >
            <RefreshCw
              className={cn(
                "w-3 h-3",
                isRefreshing && "animate-spin"
              )}
            />
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Main balance */}
        <div className="mb-2">
          <div className="flex items-baseline gap-2">
            <span className="font-mono font-bold text-4xl sm:text-5xl text-white">
              {formatCrypto(balanceCrypto)}
            </span>
            <span className="text-gold font-semibold text-lg">
              {cryptoType}
            </span>
          </div>
          <p className="text-muted text-sm mt-1 font-mono">
            ≈ $<AnimatedNumber value={balanceUsd} /> USD
          </p>
        </div>

        {/* Payment status */}
        <div className="mt-4 pt-4 border-t border-white/5">
          {hasPayment ? (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-success text-sm font-medium">
                Payment Detected — Balance Active
              </span>
            </motion.div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-gold text-sm">
                Waiting for payment...
              </span>
            </div>
          )}

          {lastUpdated && (
            <p className="text-muted/60 text-xs mt-1">
              Last updated:{" "}
              {format(lastUpdated, "HH:mm:ss")} · Auto-refreshes
              every 30s
            </p>
          )}
        </div>

        {/* ROI indicator */}
        {hasPayment && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 flex items-center gap-2 p-3 rounded-xl bg-success/10 border border-success/20"
          >
            <TrendingUp className="w-4 h-4 text-success flex-shrink-0" />
            <p className="text-success text-xs">
              Your investment is now active. Returns will be credited
              to your ROI balance.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}