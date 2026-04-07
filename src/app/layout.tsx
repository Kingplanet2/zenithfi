import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoVault — Premium Crypto Investment Platform",
  description:
    "Grow your wealth with institutional-grade crypto investment packages. Secure, transparent, and high-yield.",
  keywords: ["crypto", "investment", "bitcoin", "USDT", "yield", "returns"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-navy text-white font-body antialiased min-h-screen">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}