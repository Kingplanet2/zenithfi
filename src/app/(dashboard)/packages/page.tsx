"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { ShieldCheck, Zap, BarChart3 } from "lucide-react";
import PackageCard from "@/components/packages/PackageCard";
import SelectionModal from "@/components/packages/SelectionModal";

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

const features = [
  {
    icon: ShieldCheck,
    label: "Verified Returns",
    desc: "All returns backed by live on-chain data",
  },
  {
    icon: Zap,
    label: "Instant Setup",
    desc: "Start in under 5 minutes",
  },
  {
    icon: BarChart3,
    label: "Live Tracking",
    desc: "Real-time balance updates every 30s",
  },
];

export default function PackagesPage() {
  const { isLoaded, isSignedIn } = useUser();
  const router = useRouter();

  const [packages, setPackages] = useState<Package[]>([]);
  const [isLoadingPackages, setIsLoadingPackages] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [loadingPackageId, setLoadingPackageId] = useState<string | null>(null);

  // Redirect if not signed in
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/sign-in");
    }
  }, [isLoaded, isSignedIn, router]);

  // Fetch packages
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch("/api/packages");
        const data = await res.json();
        if (data.success) {
          setPackages(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch packages:", error);
      } finally {
        setIsLoadingPackages(false);
      }
    };

    fetchPackages();
  }, []);

  const handleSelectPackage = (pkg: Package) => {
    setLoadingPackageId(pkg.id);
    setSelectedPackage(pkg);
    setLoadingPackageId(null);
  };

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="relative border-b border-white/5 bg-navy-card/30">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-xs font-semibold tracking-widest uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Live Investment Packages
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Choose Your Investment Plan
            </h1>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Select a package that matches your investment capacity. All
              packages include live balance tracking and transparent on-chain
              verification.
            </p>
          </motion.div>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-8"
          >
            {features.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
              >
                <Icon className="w-4 h-4 text-gold" />
                <span className="text-white text-xs font-medium">{label}</span>
                <span className="text-muted text-xs hidden sm:inline">
                  — {desc}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Packages grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {isLoadingPackages ? (
          // Skeleton loading state
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/5 bg-navy-card h-[480px] animate-pulse"
              />
            ))}
          </div>
        ) : packages.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted text-lg">
              No packages available at this time.
            </p>
            <p className="text-muted/60 text-sm mt-2">
              Please check back soon or contact support.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {packages.map((pkg, index) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                index={index}
                onSelect={handleSelectPackage}
                isSelected={selectedPackage?.id === pkg.id}
                isLoading={loadingPackageId === pkg.id}
              />
            ))}
          </div>
        )}

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 p-5 rounded-2xl border border-white/5 bg-white/[0.02] text-center"
        >
          <p className="text-muted text-xs leading-relaxed max-w-2xl mx-auto">
            <span className="text-white font-medium">Risk Disclosure:</span>{" "}
            Cryptocurrency investments carry inherent risk. Expected returns are
            projections based on historical performance and are not guaranteed.
            Only invest what you can afford to lose. CryptoVault does not
            provide financial advice.
          </p>
        </motion.div>
      </div>

      {/* Selection Modal */}
      <SelectionModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
      />
    </div>
  );
}