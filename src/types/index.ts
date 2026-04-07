// ================================
// Package Types
// ================================
export type PackageTier =
  | "starter"
  | "basic"
  | "standard"
  | "premium"
  | "elite";

export interface InvestmentPackage {
  id: string;
  name: string;
  tier: PackageTier;
  minAmount: number;
  returnPercentage: number;
  durationDays: number;
  btcWalletAddress: string | null;
  usdtWalletAddress: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ================================
// User Types
// ================================
export interface UserPackageSelection {
  id: string;
  userId: string;
  packageId: string;
  package?: InvestmentPackage;
  cryptoType: "BTC" | "USDT";
  amountUsd: number;
  status: "pending" | "confirmed" | "active" | "completed" | "cancelled";
  roiBalance: number;
  confirmedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  id: string;
  clerkId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  role: "user" | "admin";
  selections?: UserPackageSelection[];
  createdAt: Date;
}

// ================================
// Blockchain API Types
// ================================
export interface WalletBalance {
  address: string;
  cryptoType: "BTC" | "USDT";
  balanceCrypto: number;
  balanceUsd: number;
  transactionCount: number;
  lastUpdated: Date;
}

export interface Transaction {
  txHash: string;
  amount: number;
  amountUsd: number;
  timestamp: Date;
  confirmations: number;
  type: "in" | "out";
}

export interface WalletData {
  balance: WalletBalance;
  transactions: Transaction[];
}

// ================================
// API Response Types
// ================================
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}