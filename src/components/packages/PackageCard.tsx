"use client";

import { motion } from "framer-motion";
import { Clock, TrendingUp, Zap, ArrowRight } from "lucide-react";
import { cn, formatUsd } from "@/lib/utils";

interface Package {
  id: string;
  name: string;
  tier: string;
  minAmountUsd: number;
  returnPercentage: number;
  durationDays: number;
  btcWalletAddress: string | null;
  usdtWalletAddress: string | null;
}

interface PackageCardProps {
  pkg: Package;
  index: number;
  onSelect: (pkg: Package) => void;
  isSelected?: boolean;
  isLoading?: boolean;
}

const TIER_CONFIG: Record<string, {
  color: string;
  gradient: string;
  border: string;
  glow: string;
  badge?: string;
}> = {
  STARTER: {
    color: "#848E9C",
    gradient: "from-slate-500/10 to-transparent",
    border: "border-slate-500/20 hover:border-slate-400/40",
    glow: "rgba(132,142,156,0.15)",
  },
  BASIC: {
    color: "#0ECB81",
    gradient: "from-emerald-500/10 to-transparent",
    border: "border-emerald-500/20 hover:border-emerald-400/40",
    glow: "rgba(14,203,129,0.15)",
  },
  STANDARD: {
    color: "#3B82F6",
    gradient: "from-blue-500/10 to-transparent",
    border: "border-blue-500/20 hover:border-blue-400/40",
    glow: "rgba(59,130,246,0.15)",
  },
  PREMIUM: {
    color: "#F0B90B",
    gradient: "from-yellow-500/10 to-transparent",
    border: "border-gold/20 hover:border-gold/50",
    glow: "rgba(240,185,11,0.2)",
    badge: "MOST POPULAR",
  },
  ELITE: {
    color: "#F6465D",
    gradient: "from-red-500/10 to-transparent",
    border: "border-red-500/20 hover:border-red-400/40",
    glow: "rgba(246,70,93,0.15)",
    badge: "HIGHEST YIELD",
  },
};

export default function PackageCard({
  pkg,
  index,
  onSelect,
  isSelected,
  isLoading,
}: PackageCardProps) {
  const config = TIER_CONFIG[pkg.tier] ?? TIER_CONFIG.STARTER;
  const estimatedProfit = pkg.minAmountUsd * (pkg.returnPercentage / 100);
  const totalReturn = pkg.minAmountUsd + estimatedProfit;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={cn(
        "relative rounded-2xl border bg-navy-card transition-all duration-200",
        "hover:-translate-y-1 hover:shadow-card-hover",
        config.border,
        isSelected && "ring-2 ring-gold shadow-gold"
      )}
    >
      {/* Top gradient */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-32 rounded-t-2xl bg-gradient-to-b opacity-60",
          config.gradient
        )}
      />

      {/* Badge */}
      {config.badge && (
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold tracking-wider"
          style={{
            backgroundColor: config.color,
            color: pkg.tier === "PREMIUM" ? "#0A0F1E" : "#FFFFFF",
          }}
        >
          {config.badge}
        </div>
      )}

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor: config.color,
                  boxShadow: `0 0 10px ${config.color}`,
                }}
              />
              <span className="text-muted text-xs font-medium tracking-widest uppercase">
                {pkg.tier}
              </span>
            </div>
            <h3 className="font-heading text-2xl font-bold">{pkg.name}</h3>
          </div>

          {/* Return badge */}
          <div
            className="px-3 py-1.5 rounded-xl text-sm font-bold font-mono"
            style={{
              backgroundColor: config.color + "20",
              color: config.color,
            }}
          >
            +{pkg.returnPercentage}%
          </div>
        </div>

        {/* Min investment — hero number */}
        <div className="mb-6 pb-6 border-b border-white/5">
          <p className="text-muted text-xs uppercase tracking-wider mb-1">
            Minimum Investment
          </p>
          <p className="font-mono text-3xl font-bold text-white">
            {formatUsd(pkg.minAmountUsd)}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="text-center p-3 rounded-xl bg-white/5">
            <TrendingUp
              className="w-4 h-4 mx-auto mb-1"
              style={{ color: config.color }}
            />
            <p className="font-mono font-bold text-sm" style={{ color: config.color }}>
              {pkg.returnPercentage}%
            </p>
            <p className="text-muted text-xs mt-0.5">ROI</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/5">
            <Clock className="w-4 h-4 mx-auto mb-1 text-muted" />
            <p className="font-mono font-bold text-sm text-white">
              {pkg.durationDays}d
            </p>
            <p className="text-muted text-xs mt-0.5">Duration</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/5">
            <Zap className="w-4 h-4 mx-auto mb-1 text-muted" />
            <p className="font-mono font-bold text-sm text-white">
              Daily
            </p>
            <p className="text-muted text-xs mt-0.5">Payout</p>
          </div>
        </div>

        {/* Profit breakdown */}
        <div className="rounded-xl bg-white/5 p-4 mb-6 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Min. investment</span>
            <span className="font-mono text-white">
              {formatUsd(pkg.minAmountUsd)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">
              Est. profit ({pkg.returnPercentage}%)
            </span>
            <span className="font-mono text-success">
              +{formatUsd(estimatedProfit)}
            </span>
          </div>
          <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-semibold">
            <span className="text-white">Total return</span>
            <span className="font-mono text-white">
              {formatUsd(totalReturn)}
            </span>
          </div>
        </div>

        {/* Crypto support */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-muted text-xs">Accepts:</span>
          {pkg.btcWalletAddress && (
            <span className="px-2 py-1 rounded-lg bg-orange-500/10 text-orange-400 text-xs font-semibold">
              ₿ BTC
            </span>
          )}
          {pkg.usdtWalletAddress && (
            <span className="px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
              ₮ USDT TRC20
            </span>
          )}
          {!pkg.btcWalletAddress && !pkg.usdtWalletAddress && (
            <span className="px-2 py-1 rounded-lg bg-white/5 text-muted text-xs">
              Coming soon
            </span>
          )}
        </div>

        {/* CTA */}
        <button
          onClick={() => onSelect(pkg)}
          disabled={isLoading}
          className={cn(
            "w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-200",
            "flex items-center justify-center gap-2 group",
            "hover:scale-[1.02] active:scale-[0.98]",
            isSelected
              ? "bg-gold text-navy"
              : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
          )}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12" cy="12" r="10"
                  stroke="currentColor" strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              Processing...
            </span>
          ) : isSelected ? (
            <>
              Selected <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              Select Package
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}