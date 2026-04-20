"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Save,
  Bitcoin,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { truncateAddress } from "@/lib/utils";

interface Package {
  id: string;
  name: string;
  tier: string;
  minAmountUsd: number;
  btcWalletAddress: string | null;
  usdtWalletAddress: string | null;
}

export default function AdminWalletsPage() {
const [packages, setPackages] = useState<Package[]>([]);
const [isLoading, setIsLoading] = useState(true);
const [forms, setForms] = useState<Record<string, { btc: string; usdt: string }>>({});
const [saving, setSaving] = useState<string | null>(null);
const [successId, setSuccessId] = useState<string | null>(null);
const [error, setError] = useState<string | null>(null);
const [showFull, setShowFull] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await fetch("/api/admin/packages");
      const data = await res.json();
      if (data.success) {
        setPackages(data.data);
        // Initialize forms with existing values
        const initialForms: Record<string, { btc: string; usdt: string }> = {};
        data.data.forEach((pkg: Package) => {
          initialForms[pkg.id] = {
            btc: pkg.btcWalletAddress ?? "",
            usdt: pkg.usdtWalletAddress ?? "",
          };
        });
        setForms(initialForms);
      }
    } catch {
      setError("Failed to load packages");
    } finally {
      setIsLoading(false);
    }
  };

  const saveWallet = async (pkg: Package) => {
    setSaving(pkg.id);
    setError(null);

    try {
      const res = await fetch("/api/admin/wallets", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: pkg.id,
          btcWalletAddress: forms[pkg.id]?.btc || null,
          usdtWalletAddress: forms[pkg.id]?.usdt || null,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.error ?? "Failed to save");
        return;
      }

      setPackages((prev) =>
        prev.map((p) =>
          p.id === pkg.id
            ? {
                ...p,
                btcWalletAddress:
                  forms[pkg.id]?.btc || null,
                usdtWalletAddress:
                  forms[pkg.id]?.usdt || null,
              }
            : p
        )
      );

      setSuccessId(pkg.id);
      setTimeout(() => setSuccessId(null), 2000);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold">
          Wallet Management
        </h1>
        <p className="text-muted mt-1 text-sm">
          Set BTC and USDT TRC20 wallet addresses for each package.
          All users selecting that package will see these addresses.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-danger/10 border border-danger/20 mb-6">
          <AlertCircle className="w-4 h-4 text-danger" />
          <p className="text-danger text-sm">{error}</p>
        </div>
      )}

      <div className="space-y-5">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "p-6 rounded-2xl border bg-navy-card transition-all duration-200",
              successId === pkg.id
                ? "border-success/30"
                : "border-white/10"
            )}
          >
            {/* Package header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="text-muted text-xs uppercase tracking-wider">
                  {pkg.tier}
                </span>
                <h3 className="font-heading font-bold text-lg">
                  {pkg.name}
                </h3>
              </div>
              {successId === pkg.id && (
                <span className="flex items-center gap-1 text-success text-xs">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Saved successfully
                </span>
              )}
            </div>

            <div className="space-y-4">
              {/* BTC Address */}
              <div>
                <label className="flex items-center gap-2 text-muted text-xs uppercase tracking-wider mb-2">
                  <Bitcoin className="w-3.5 h-3.5 text-orange-400" />
                  Bitcoin (BTC) Wallet Address
                </label>
                <div className="flex gap-2">
                  <input
                    type={
                      showFull[pkg.id + "btc"] ? "text" : "text"
                    }
                    value={forms[pkg.id]?.btc ?? ""}
                    onChange={(e) =>
                      setForms((f) => ({
                        ...f,
                        [pkg.id]: {
                          ...f[pkg.id],
                          btc: e.target.value,
                        },
                      }))
                    }
                    placeholder="bc1q... or 1A1z... or 3J98..."
                    className="flex-1 bg-navy border border-white/10 text-white placeholder:text-muted/40 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-400/50 transition-colors font-mono"
                  />
                  <button
                    onClick={() =>
                      setShowFull((s) => ({
                        ...s,
                        [pkg.id + "btc"]: !s[pkg.id + "btc"],
                      }))
                    }
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    {showFull[pkg.id + "btc"] ? (
                      <EyeOff className="w-4 h-4 text-muted" />
                    ) : (
                      <Eye className="w-4 h-4 text-muted" />
                    )}
                  </button>
                </div>
                {pkg.btcWalletAddress && (
                  <p className="text-muted text-xs mt-1">
                    Current:{" "}
                    <span className="font-mono text-white/60">
                      {truncateAddress(pkg.btcWalletAddress, 8)}
                    </span>
                  </p>
                )}
              </div>

              {/* USDT Address */}
              <div>
                <label className="flex items-center gap-2 text-muted text-xs uppercase tracking-wider mb-2">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  USDT TRC20 Wallet Address
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={forms[pkg.id]?.usdt ?? ""}
                    onChange={(e) =>
                      setForms((f) => ({
                        ...f,
                        [pkg.id]: {
                          ...f[pkg.id],
                          usdt: e.target.value,
                        },
                      }))
                    }
                    placeholder="T... (TRC20 address starts with T)"
                    className="flex-1 bg-navy border border-white/10 text-white placeholder:text-muted/40 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-400/50 transition-colors font-mono"
                  />
                </div>
                {pkg.usdtWalletAddress && (
                  <p className="text-muted text-xs mt-1">
                    Current:{" "}
                    <span className="font-mono text-white/60">
                      {truncateAddress(pkg.usdtWalletAddress, 8)}
                    </span>
                  </p>
                )}
              </div>
            </div>

            {/* Save button */}
            <button
              onClick={() => saveWallet(pkg)}
              disabled={saving === pkg.id}
              className="mt-5 flex items-center gap-2 bg-gold text-navy font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-gold-light transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving === pkg.id
                ? "Saving..."
                : "Save Wallet Addresses"}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}