"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Clock, TrendingUp, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatUsd } from "@/lib/utils";

const packages = [
  {
    name: "Starter",
    tier: "starter",
    minAmount: 100,
    returnPercentage: 10,
    durationDays: 7,
    color: "#848E9C",
    gradient: "from-slate-500/10 to-slate-600/5",
    border: "border-slate-500/20 hover:border-slate-400/40",
  },
  {
    name: "Basic",
    tier: "basic",
    minAmount: 500,
    returnPercentage: 20,
    durationDays: 14,
    color: "#0ECB81",
    gradient: "from-emerald-500/10 to-emerald-600/5",
    border: "border-emerald-500/20 hover:border-emerald-400/40",
  },
  {
    name: "Standard",
    tier: "standard",
    minAmount: 1000,
    returnPercentage: 35,
    durationDays: 30,
    color: "#3B82F6",
    gradient: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/20 hover:border-blue-400/40",
  },
  {
    name: "Premium",
    tier: "premium",
    minAmount: 5000,
    returnPercentage: 50,
    durationDays: 60,
    color: "#F0B90B",
    gradient: "from-gold/10 to-gold-dark/5",
    border: "border-gold/20 hover:border-gold/50",
    featured: true,
  },
  {
    name: "Elite",
    tier: "elite",
    minAmount: 10000,
    returnPercentage: 100,
    durationDays: 90,
    color: "#F6465D",
    gradient: "from-red-500/10 to-red-600/5",
    border: "border-red-500/20 hover:border-red-400/40",
  },
];

export default function PackagePreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Investment Plans
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 mb-4">
            Choose Your Growth Path
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Five tiers designed for every investor — from first-time buyers to
            seasoned crypto traders.
          </p>
        </motion.div>

        {/* Package grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.tier}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={cn(
                "relative rounded-2xl border bg-gradient-to-br p-6 transition-all duration-200 group cursor-pointer",
                pkg.gradient,
                pkg.border,
                "bg-navy-card hover:shadow-card-hover hover:-translate-y-1"
              )}
              style={{ backgroundColor: "#1A2744" }}
            >
              {/* Featured badge */}
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold rounded-full text-navy text-xs font-bold tracking-wide">
                  MOST POPULAR
                </div>
              )}

              {/* Tier color dot + name */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-3 h-3 rounded-full ring-4 ring-current/20"
                  style={{ backgroundColor: pkg.color, boxShadow: `0 0 12px ${pkg.color}60` }}
                />
                <span className="font-heading font-bold text-xl">
                  {pkg.name}
                </span>
              </div>

              {/* Min investment */}
              <div className="mb-5">
                <span className="text-muted text-xs uppercase tracking-wider">
                  Min. Investment
                </span>
                <p className="font-mono text-2xl font-bold text-white mt-1">
                  {formatUsd(pkg.minAmount)}
                </p>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-muted text-xs mb-1">
                    <TrendingUp className="w-3 h-3" />
                    Return
                  </div>
                  <p
                    className="font-heading font-bold text-lg"
                    style={{ color: pkg.color }}
                  >
                    {pkg.returnPercentage}%
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-muted text-xs mb-1">
                    <Clock className="w-3 h-3" />
                    Duration
                  </div>
                  <p className="font-heading font-bold text-lg text-white">
                    {pkg.durationDays}d
                  </p>
                </div>
              </div>

              {/* Profit estimate */}
              <div className="flex items-center justify-between bg-white/5 rounded-xl p-3 mb-5">
                <div className="flex items-center gap-1.5 text-muted text-xs">
                  <DollarSign className="w-3 h-3" />
                  Est. Profit
                </div>
                <span className="text-success font-mono font-semibold text-sm">
                  +{formatUsd(pkg.minAmount * (pkg.returnPercentage / 100))}
                </span>
              </div>

              {/* CTA */}
              <Link
                href="/packages"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-white/10 text-sm font-semibold text-white hover:bg-white/5 transition-all duration-200 group-hover:border-white/20"
              >
                Select Plan
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all duration-200"
          >
            View Full Package Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}