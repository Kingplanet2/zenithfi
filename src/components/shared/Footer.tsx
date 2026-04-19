import Link from "next/link";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gold/10 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-gold" fill="currentColor" />
            </div>
            <span className="font-heading font-bold text-lg">
              Crypto<span className="text-gold">Vault</span>
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-muted">
            <Link href="/packages" className="hover:text-white transition-colors">
              Packages
            </Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/sign-up" className="hover:text-white transition-colors">
              Get Started
            </Link>
          </div>

          {/* Disclaimer */}
          <p className="text-muted/50 text-xs text-center md:text-right max-w-xs">
            Demo platform. Not financial advice. Crypto investments carry risk.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-muted/40">
          © {new Date().getFullYear()} CryptoVault. All rights reserved.
        </div>
      </div>
    </footer>
  );
}