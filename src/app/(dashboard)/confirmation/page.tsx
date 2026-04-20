"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  Clock,
  Package,
  ArrowRight,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useWalletBalance } from "@/hooks/useWalletBalance";
import BalanceCard from "@/components/wallet/BalanceCard";
import TransactionHistory from "@/components/wallet/TransactionHistory";
import { formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface Selection {
  id: string;
  cryptoType: "BTC" | "USDT";
  status: string;
  amountUsd: number;
  roiBalance: number;
  paymentSentAt: string | null;
  package: {
    name: string;
    tier: string;
    minAmountUsd: number;
    returnPercentage: number;
    durationDays: number;
    btcWalletAddress: string | null;
    usdtWalletAddress: string | null;
  };
}

// Confetti component
function Confetti() {
  const colors = [
    "#F0B90B",
    "#0ECB81",
    "#3B82F6",
    "#F6465D",
    "#FFFFFF",
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-sm"
          style={{
            backgroundColor: colors[i % colors.length],
            left: `${Math.random() * 100}%`,
            top: "-10px",
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [
              "0px",
              `${(Math.random() - 0.5) * 200}px`,
            ],
            rotate: [0, Math.random() * 720],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

const statusConfig: Record<
  string,
  {
    label: string;
    color: string;
    bg: string;
    border: string;
    icon: React.ElementType;
  }
> = {
  PENDING: {
    label: "Awaiting Payment",
    color: "text-gold",
    bg: "bg-gold/10",
    border: "border-gold/20",
    icon: Clock,
  },
  PAYMENT_SENT: {
    label: "Payment Sent — Verifying On-Chain",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
    icon: Clock,
  },
  CONFIRMED: {
    label: "Payment Confirmed",
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
    icon: CheckCircle,
  },
  ACTIVE: {
    label: "Investment Active",
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
    icon: TrendingUp,
  },
};

export default function ConfirmationPage() {
  const router = useRouter();
  const [selection, setSelection] = useState<Selection | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const prevBalanceRef = useRef(0);

  // Fetch selection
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

  const walletAddress =
    selection?.cryptoType === "BTC"
      ? selection.package.btcWalletAddress
      : selection?.package.usdtWalletAddress;

  const {
    data: walletData,
    isLoading: balanceLoading,
    isRefreshing,
    lastUpdated,
    refresh,
  } = useWalletBalance(
    walletAddress ?? null,
    selection?.cryptoType ?? null,
    true
  );

  // Detect payment and show confetti
  useEffect(() => {
    if (!walletData) return;
    const currentBalance = walletData.balance.balanceCrypto;

    if (currentBalance > 0 && prevBalanceRef.current === 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }

    prevBalanceRef.current = currentBalance;
  }, [walletData]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!selection) return null;

  const status =
    statusConfig[selection.status] ?? statusConfig.PENDING;
  const StatusIcon = status.icon;
  const hasPayment =
    (walletData?.balance.balanceCrypto ?? 0) > 0;
  const estimatedProfit =
    selection.package.minAmountUsd *
    (selection.package.returnPercentage / 100);

  return (
    <>
      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && <Confetti />}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {/* Payment detected banner */}
          <AnimatePresence>
            {hasPayment && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 p-4 rounded-2xl bg-success/10 border border-success/20 mb-6"
              >
                <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-success font-semibold text-sm">
                    Payment Detected!
                  </p>
                  <p className="text-success/70 text-xs">
                    Your investment is now active and earning returns.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-2 text-muted text-sm mb-2">
            <Package className="w-4 h-4" />
            <span>{selection.package.name} Package</span>
          </div>
          <h1 className="font-heading text-3xl font-bold">
            Investment Confirmation
          </h1>
        </motion.div>

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={cn(
            "flex items-center gap-3 p-4 rounded-2xl border mb-6",
            status.bg,
            status.border
          )}
        >
          <StatusIcon
            className={cn("w-5 h-5 flex-shrink-0", status.color)}
          />
          <div>
            <p className={cn("font-semibold text-sm", status.color)}>
              {status.label}
            </p>
            <p className="text-muted text-xs mt-0.5">
              {selection.status === "PAYMENT_SENT"
                ? "We're monitoring the blockchain for your transaction. This usually takes 1–30 minutes."
                : selection.status === "PENDING"
                ? "Please complete your payment to activate your investment."
                : "Your investment is live and generating returns."}
            </p>
          </div>
        </motion.div>

        {/* Live Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          {balanceLoading ? (
            <div className="p-6 rounded-2xl border border-white/10 bg-navy-card animate-pulse h-48" />
          ) : walletData ? (
            <BalanceCard
              balanceCrypto={walletData.balance.balanceCrypto}
              balanceUsd={walletData.balance.balanceUsd}
              cryptoType={selection.cryptoType}
              isRefreshing={isRefreshing}
              lastUpdated={lastUpdated}
              onRefresh={refresh}
              hasPayment={hasPayment}
            />
          ) : (
            <div className="p-6 rounded-2xl border border-white/10 bg-navy-card text-center">
              <p className="text-muted text-sm">
                Unable to fetch live balance.
              </p>
              <button
                onClick={refresh}
                className="text-gold text-xs mt-2 hover:underline"
              >
                Try again
              </button>
            </div>
          )}
        </motion.div>

        {/* ROI Balance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="p-5 rounded-2xl border border-gold/20 bg-gold/5 mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-xs uppercase tracking-wider mb-1">
                Your ROI Balance
              </p>
              <p className="font-mono font-bold text-3xl text-white">
                {formatUsd(selection.roiBalance)}
              </p>
              <p className="text-muted text-xs mt-1">
                Updated by admin as returns are credited
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-gold" />
            </div>
          </div>
        </motion.div>

        {/* Investment Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-5 rounded-2xl border border-white/10 bg-navy-card mb-6"
        >
          <h3 className="font-heading font-semibold text-sm mb-4 text-muted uppercase tracking-wider">
            Investment Details
          </h3>
          <div className="space-y-3">
            {[
              {
                label: "Package",
                value: selection.package.name,
              },
              {
                label: "Crypto Type",
                value: selection.cryptoType,
              },
              {
                label: "Amount Sent",
                value: selection.amountUsd > 0
                  ? formatUsd(selection.amountUsd)
                  : "—",
              },
              {
                label: "Min. Investment",
                value: formatUsd(selection.package.minAmountUsd),
              },
              {
                label: "Expected Return",
                value: `+${selection.package.returnPercentage}%`,
                highlight: true,
              },
              {
                label: "Est. Profit",
                value: `+${formatUsd(estimatedProfit)}`,
                highlight: true,
              },
              {
                label: "Duration",
                value: `${selection.package.durationDays} days`,
              },
            ].map(({ label, value, highlight }) => (
              <div
                key={label}
                className="flex justify-between text-sm"
              >
                <span className="text-muted">{label}</span>
                <span
                  className={cn(
                    "font-medium font-mono",
                    highlight ? "text-success" : "text-white"
                  )}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Transaction History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="p-5 rounded-2xl border border-white/10 bg-navy-card mb-6"
        >
          <h3 className="font-heading font-semibold text-sm mb-4 text-muted uppercase tracking-wider">
            Recent Transactions
          </h3>
          <TransactionHistory
            transactions={walletData?.transactions ?? []}
            cryptoType={selection.cryptoType}
          />
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <button
            onClick={() => router.push("/dashboard")}
            className="flex-1 py-3.5 rounded-full bg-gold text-navy font-semibold text-sm hover:bg-gold-light transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02]"
          >
            Go to Dashboard
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => router.push("/wallet")}
            className="flex-1 py-3.5 rounded-full border border-white/10 text-white font-medium text-sm hover:border-white/20 transition-all duration-200 flex items-center justify-center gap-2"
          >
            View Wallet
          </button>
        </motion.div>
      </div>
    </>
  );
}