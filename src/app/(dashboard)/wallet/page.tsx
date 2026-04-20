"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Copy,
  CheckCircle,
  Clock,
  AlertCircle,
  Bitcoin,
  DollarSign,
  ArrowRight,
  Package,
  Shield,
} from "lucide-react";
import { useCountdown } from "@/hooks/useCountdown";
import { formatUsd, truncateAddress } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface Selection {
  id: string;
  cryptoType: "BTC" | "USDT";
  status: string;
  expiresAt: string;
  amountUsd: number;
  package: {
    id: string;
    name: string;
    tier: string;
    minAmountUsd: number;
    returnPercentage: number;
    durationDays: number;
    btcWalletAddress: string | null;
    usdtWalletAddress: string | null;
  };
}

export default function WalletPage() {
  const router = useRouter();
  const [selection, setSelection] = useState<Selection | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [amountUsd, setAmountUsd] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const expiresAt = selection?.expiresAt
    ? new Date(selection.expiresAt)
    : null;
  const { minutes, seconds, isExpired, progress } = useCountdown(expiresAt);

  // Fetch active selection
  useEffect(() => {
    const fetchSelection = async () => {
      try {
        const res = await fetch("/api/packages/my-selection");
        const data = await res.json();

        if (data.success && data.data) {
          setSelection(data.data);
        } else {
          router.push("/packages");
        }
      } catch {
        router.push("/packages");
      } finally {
        setIsLoading(false);
      }
    };

    fetchSelection();
  }, [router]);

  // Get wallet address based on crypto type
  const walletAddress =
    selection?.cryptoType === "BTC"
      ? selection.package.btcWalletAddress
      : selection?.package.usdtWalletAddress;

  // Copy to clipboard
  const handleCopy = async () => {
    if (!walletAddress) return;
    await navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Mark payment as sent
  const handlePaymentSent = async () => {
    if (!selection) return;
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/packages/payment-sent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectionId: selection.id,
          amountUsd: parseFloat(amountUsd) || 0,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.error ?? "Something went wrong.");
        return;
      }

      setSubmitted(true);
      setTimeout(() => router.push("/confirmation"), 2000);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!selection || !walletAddress) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-danger mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold mb-2">
            No Active Selection
          </h2>
          <p className="text-muted mb-6">
            Please select an investment package first.
          </p>
          <button
            onClick={() => router.push("/packages")}
            className="bg-gold text-navy font-semibold px-6 py-3 rounded-full hover:bg-gold-light transition-all"
          >
            Browse Packages
          </button>
        </div>
      </div>
    );
  }

  // Success state
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-success" />
          </div>
          <h2 className="font-heading text-2xl font-bold mb-2">
            Payment Recorded!
          </h2>
          <p className="text-muted">
            Redirecting to confirmation page...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 text-muted text-sm mb-2">
          <Package className="w-4 h-4" />
          <span>{selection.package.name} Package</span>
          <span>•</span>
          <span className="text-gold font-medium">
            {selection.cryptoType === "BTC" ? "Bitcoin" : "USDT TRC20"}
          </span>
        </div>
        <h1 className="font-heading text-3xl font-bold">
          Send Your Payment
        </h1>
        <p className="text-muted mt-2 text-sm">
          Send at least{" "}
          <span className="text-white font-medium">
            {formatUsd(selection.package.minAmountUsd)}
          </span>{" "}
          worth of{" "}
          <span className="text-white font-medium">
            {selection.cryptoType}
          </span>{" "}
          to the address below.
        </p>
      </motion.div>

      {/* Countdown Timer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className={cn(
          "p-4 rounded-2xl border mb-6 flex items-center justify-between",
          isExpired
            ? "border-danger/30 bg-danger/10"
            : "border-gold/20 bg-gold/5"
        )}
      >
        <div className="flex items-center gap-3">
          <Clock
            className={cn(
              "w-5 h-5",
              isExpired ? "text-danger" : "text-gold"
            )}
          />
          <div>
            <p
              className={cn(
                "text-sm font-medium",
                isExpired ? "text-danger" : "text-gold"
              )}
            >
              {isExpired ? "Payment Window Expired" : "Time Remaining"}
            </p>
            <p className="text-muted text-xs">
              {isExpired
                ? "Please select a new package"
                : "Complete your transfer before time runs out"}
            </p>
          </div>
        </div>

        {!isExpired && (
          <div className="text-right">
            <p className="font-mono font-bold text-2xl text-white">
              {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </p>
          </div>
        )}
      </motion.div>

      {/* Progress bar */}
      {!isExpired && (
        <div className="h-1 bg-white/5 rounded-full mb-6 overflow-hidden">
          <motion.div
            className="h-full bg-gold rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}

      {/* QR Code + Wallet Address */}
      {!isExpired && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="p-6 rounded-2xl border border-white/10 bg-navy-card mb-6"
        >
          {/* Crypto type header */}
          <div className="flex items-center gap-3 mb-6">
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                selection.cryptoType === "BTC"
                  ? "bg-orange-500/10"
                  : "bg-emerald-500/10"
              )}
            >
              {selection.cryptoType === "BTC" ? (
                <Bitcoin className="w-5 h-5 text-orange-400" />
              ) : (
                <DollarSign className="w-5 h-5 text-emerald-400" />
              )}
            </div>
            <div>
              <p className="font-semibold text-white">
                {selection.cryptoType === "BTC"
                  ? "Bitcoin (BTC)"
                  : "Tether (USDT TRC20)"}
              </p>
              <p className="text-muted text-xs">
                Send only {selection.cryptoType} to this address
              </p>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white rounded-2xl">
              <QRCodeSVG
                value={walletAddress}
                size={180}
                bgColor="#FFFFFF"
                fgColor="#0A0F1E"
                level="H"
              />
            </div>
          </div>

          {/* Wallet address */}
          <div className="mb-2">
            <p className="text-muted text-xs uppercase tracking-wider mb-2">
              Wallet Address
            </p>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-navy border border-white/10">
              <p className="font-mono text-sm text-white flex-1 break-all">
                {walletAddress}
              </p>
              <button
                onClick={handleCopy}
                className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200",
                  copied
                    ? "bg-success/20 text-success"
                    : "bg-white/10 text-muted hover:bg-white/20 hover:text-white"
                )}
              >
                {copied ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <AnimatePresence>
              {copied && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-success text-xs mt-1"
                >
                  ✓ Address copied to clipboard
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Investment Summary */}
      {!isExpired && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="p-5 rounded-2xl border border-white/10 bg-navy-card mb-6"
        >
          <h3 className="font-heading font-semibold text-sm mb-4 text-muted uppercase tracking-wider">
            Investment Summary
          </h3>
          <div className="space-y-3">
            {[
              {
                label: "Package",
                value: selection.package.name,
              },
              {
                label: "Min. Amount",
                value: formatUsd(selection.package.minAmountUsd),
              },
              {
                label: "Expected Return",
                value: `+${selection.package.returnPercentage}%`,
                highlight: true,
              },
              {
                label: "Duration",
                value: `${selection.package.durationDays} days`,
              },
              {
                label: "Payment Method",
                value: selection.cryptoType === "BTC"
                  ? "Bitcoin (BTC)"
                  : "USDT TRC20",
              },
            ].map(({ label, value, highlight }) => (
              <div
                key={label}
                className="flex justify-between text-sm"
              >
                <span className="text-muted">{label}</span>
                <span
                  className={cn(
                    "font-medium",
                    highlight ? "text-success" : "text-white"
                  )}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Amount input */}
      {!isExpired && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="mb-4"
        >
          <label className="text-muted text-xs uppercase tracking-wider mb-2 block">
            Amount You Are Sending (USD equivalent)
          </label>
          <input
            type="number"
            placeholder={`Min. ${formatUsd(selection.package.minAmountUsd)}`}
            value={amountUsd}
            onChange={(e) => setAmountUsd(e.target.value)}
            className="w-full bg-navy border border-white/10 text-white placeholder:text-muted/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-all duration-200 font-mono"
          />
        </motion.div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-danger/10 border border-danger/20 mb-4">
          <AlertCircle className="w-4 h-4 text-danger flex-shrink-0 mt-0.5" />
          <p className="text-danger text-xs">{error}</p>
        </div>
      )}

      {/* CTA */}
      {isExpired ? (
        <button
          onClick={() => router.push("/packages")}
          className="w-full py-4 rounded-full bg-gold text-navy font-semibold text-sm hover:bg-gold-light transition-all duration-200 flex items-center justify-center gap-2"
        >
          Select a New Package
          <ArrowRight className="w-4 h-4" />
        </button>
      ) : (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          onClick={handlePaymentSent}
          disabled={isSubmitting}
          className={cn(
            "w-full py-4 rounded-full font-semibold text-sm transition-all duration-200",
            "flex items-center justify-center gap-2",
            isSubmitting
              ? "bg-white/10 text-muted cursor-not-allowed"
              : "bg-gold text-navy hover:bg-gold-light hover:scale-[1.02] active:scale-[0.98]"
          )}
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12" cy="12" r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              Processing...
            </span>
          ) : (
            <>
              <CheckCircle className="w-4 h-4" />
              I Have Sent Payment
            </>
          )}
        </motion.button>
      )}

      {/* Security note */}
      {!isExpired && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-start gap-2 mt-4 p-3 rounded-xl bg-white/[0.02] border border-white/5"
        >
          <Shield className="w-4 h-4 text-muted flex-shrink-0 mt-0.5" />
          <p className="text-muted text-xs leading-relaxed">
            Only send {selection.cryptoType} to this address. Sending any
            other cryptocurrency will result in permanent loss. After
            sending, click the button above and our system will verify
            your transaction on-chain.
          </p>
        </motion.div>
      )}
    </div>
  );
}