import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format USD amounts
export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

// Format crypto amounts
export function formatCrypto(amount: number, decimals = 8): string {
  return amount.toFixed(decimals).replace(/\.?0+$/, "");
}

// Truncate wallet address for display
export function truncateAddress(address: string, chars = 6): string {
  if (!address) return "";
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

// Format large numbers with commas
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}