import { InvestmentPackage } from "@/types";

// Default packages — will be replaced by DB values in production
export const DEFAULT_PACKAGES: Omit<InvestmentPackage, "id" | "createdAt" | "updatedAt" | "btcWalletAddress" | "usdtWalletAddress">[] = [
  {
    name: "Starter",
    tier: "starter",
    minAmount: 100,
    returnPercentage: 10,
    durationDays: 7,
    isActive: true,
  },
  {
    name: "Basic",
    tier: "basic",
    minAmount: 500,
    returnPercentage: 20,
    durationDays: 14,
    isActive: true,
  },
  {
    name: "Standard",
    tier: "standard",
    minAmount: 1000,
    returnPercentage: 35,
    durationDays: 30,
    isActive: true,
  },
  {
    name: "Premium",
    tier: "premium",
    minAmount: 5000,
    returnPercentage: 50,
    durationDays: 60,
    isActive: true,
  },
  {
    name: "Elite",
    tier: "elite",
    minAmount: 10000,
    returnPercentage: 100,
    durationDays: 90,
    isActive: true,
  },
];

export const PACKAGE_COLORS: Record<string, string> = {
  starter: "#848E9C",
  basic: "#0ECB81",
  standard: "#3B82F6",
  premium: "#F0B90B",
  elite: "#F6465D",
};

export const PACKAGE_GRADIENTS: Record<string, string> = {
  starter: "from-gray-500/20 to-gray-700/5",
  basic: "from-emerald-500/20 to-emerald-700/5",
  standard: "from-blue-500/20 to-blue-700/5",
  premium: "from-gold/20 to-gold-dark/5",
  elite: "from-red-500/20 to-red-700/5",
};

export const PAYMENT_TIMEOUT_MINUTES = 30;

export const BALANCE_REFRESH_INTERVAL_MS = 30_000; // 30 seconds

export const BLOCKCHAIR_BTC_API = "https://api.blockchair.com/bitcoin";
export const TRONSCAN_API = "https://apilist.tronscanapi.com/api";