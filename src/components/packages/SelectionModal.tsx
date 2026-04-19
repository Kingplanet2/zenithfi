"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { X, Bitcoin, DollarSign, AlertCircle, ArrowRight } from "lucide-react";
import { formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";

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

interface SelectionModalProps {
  pkg: Package | null;
  onClose: () => void;
}

export default function SelectionModal({ pkg, onClose }: SelectionModalProps) {
  const router = useRouter();
  const [cryptoType, setCryptoType] = useState<"BTC" | "USDT" | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!pkg) return null;

  const handleConfirm = async () => {
    if (!cryptoType) {
      setError("Please select a payment currency.");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/packages/select", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: pkg.id,
          cryptoType,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      // Redirect to wallet page
      router.push("/wallet");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {pkg && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md px-4"
          >
            <div className="bg-navy-card rounded-2xl border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.6)] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <div>
                  <p className="text-muted text-xs uppercase tracking-wider mb-1">
                    Confirm Selection
                  </p>
                  <h3 className="font-heading text-xl font-bold">
                    {pkg.name} Package
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-muted" />
                </button>
              </div>

              <div className="p-6">
                {/* Package summary */}
                <div className="rounded-xl bg-white/5 p-4 mb-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Min. Investment</span>
                    <span className="font-mono font-semibold">
                      {formatUsd(pkg.minAmountUsd)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Expected Return</span>
                    <span className="font-mono font-semibold text-success">
                      +{pkg.returnPercentage}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Duration</span>
                    <span className="font-mono font-semibold">
                      {pkg.durationDays} days
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Est. Profit</span>
                    <span className="font-mono font-semibold text-success">
                      +
                      {formatUsd(
                        pkg.minAmountUsd * (pkg.returnPercentage / 100)
                      )}
                    </span>
                  </div>
                </div>

                {/* Crypto type selection */}
                <div className="mb-6">
                  <p className="text-white text-sm font-semibold mb-3">
                    Choose payment currency
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {/* BTC */}
                    <button
                      onClick={() =>
                        pkg.btcWalletAddress && setCryptoType("BTC")
                      }
                      disabled={!pkg.btcWalletAddress}
                      className={cn(
                        "p-4 rounded-xl border transition-all duration-200 text-left",
                        !pkg.btcWalletAddress &&
                          "opacity-40 cursor-not-allowed",
                        cryptoType === "BTC"
                          ? "border-orange-400 bg-orange-400/10"
                          : "border-white/10 bg-white/5 hover:border-white/20"
                      )}
                    >
                      <Bitcoin className="w-6 h-6 text-orange-400 mb-2" />
                      <p className="font-semibold text-sm text-white">
                        Bitcoin
                      </p>
                      <p className="text-muted text-xs">BTC</p>
                    </button>

                    {/* USDT */}
                    <button
                      onClick={() =>
                        pkg.usdtWalletAddress && setCryptoType("USDT")
                      }
                      disabled={!pkg.usdtWalletAddress}
                      className={cn(
                        "p-4 rounded-xl border transition-all duration-200 text-left",
                        !pkg.usdtWalletAddress &&
                          "opacity-40 cursor-not-allowed",
                        cryptoType === "USDT"
                          ? "border-emerald-400 bg-emerald-400/10"
                          : "border-white/10 bg-white/5 hover:border-white/20"
                      )}
                    >
                      <DollarSign className="w-6 h-6 text-emerald-400 mb-2" />
                      <p className="font-semibold text-sm text-white">
                        Tether
                      </p>
                      <p className="text-muted text-xs">USDT TRC20</p>
                    </button>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-danger/10 border border-danger/20 mb-4">
                    <AlertCircle className="w-4 h-4 text-danger flex-shrink-0 mt-0.5" />
                    <p className="text-danger text-xs">{error}</p>
                  </div>
                )}

                {/* Notice */}
                <p className="text-muted text-xs mb-5 leading-relaxed">
                  After confirming, you&apos;ll be shown the wallet address to send
                  your investment to. You have{" "}
                  <span className="text-white font-medium">30 minutes</span> to
                  complete the transfer.
                </p>

                {/* Confirm button */}
                <button
                  onClick={handleConfirm}
                  disabled={isLoading || !cryptoType}
                  className={cn(
                    "w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-200",
                    "flex items-center justify-center gap-2",
                    cryptoType && !isLoading
                      ? "bg-gold text-navy hover:bg-gold-light hover:scale-[1.02] active:scale-[0.98]"
                      : "bg-white/10 text-muted cursor-not-allowed"
                  )}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8H4z"
                        />
                      </svg>
                      Confirming...
                    </span>
                  ) : (
                    <>
                      Confirm & Get Wallet Address
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}