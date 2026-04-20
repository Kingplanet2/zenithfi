"use client";

import { motion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { formatCrypto, formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface Transaction {
  txHash: string;
  amount: number;
  amountUsd: number;
  timestamp: Date;
  confirmations: number;
  type: "in" | "out";
}

interface TransactionHistoryProps {
  transactions: Transaction[];
  cryptoType: "BTC" | "USDT";
}

export default function TransactionHistory({
  transactions,
  cryptoType,
}: TransactionHistoryProps) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted text-sm">No transactions yet</p>
        <p className="text-muted/60 text-xs mt-1">
          Transactions will appear here once detected
        </p>
      </div>
    );
  }

  const explorerUrl = (txHash: string) =>
    cryptoType === "BTC"
      ? `https://blockchair.com/bitcoin/transaction/${txHash}`
      : `https://tronscan.org/#/transaction/${txHash}`;

  return (
    <div className="space-y-3">
      {transactions.map((tx, i) => (
        <motion.div
          key={tx.txHash}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-200"
        >
          {/* Icon */}
          <div
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0",
              tx.type === "in"
                ? "bg-success/10"
                : "bg-danger/10"
            )}
          >
            {tx.type === "in" ? (
              <ArrowDownLeft className="w-4 h-4 text-success" />
            ) : (
              <ArrowUpRight className="w-4 h-4 text-danger" />
            )}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
                <p className="font-mono text-xs text-muted truncate">
                  {tx.txHash.slice(0, 16)}...
                </p>
                
                <a
                  href={explorerUrl(tx.txHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-gold transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            <p className="text-muted text-xs mt-0.5">
              {format(new Date(tx.timestamp), "MMM d, yyyy HH:mm")}
              {" · "}
              <span
                className={
                  tx.confirmations > 0
                    ? "text-success"
                    : "text-gold"
                }
              >
                {tx.confirmations > 0
                  ? "Confirmed"
                  : "Pending"}
              </span>
            </p>
          </div>

          {/* Amount */}
          <div className="text-right shrink-0">
            <p
              className={cn(
                "font-mono font-semibold text-sm",
                tx.type === "in" ? "text-success" : "text-danger"
              )}
            >
              {tx.type === "in" ? "+" : "-"}
              {formatCrypto(tx.amount)} {cryptoType}
            </p>
            <p className="text-muted text-xs">
              {formatUsd(tx.amountUsd)}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}