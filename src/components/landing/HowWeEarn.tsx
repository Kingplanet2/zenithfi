"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, ArrowLeftRight, Droplets, Layers } from "lucide-react";

const strategies = [
  {
    icon: Bot,
    title: "Algorithmic Trading",
    tag: "24/7 Automated",
    description:
      "Our proprietary trading algorithms execute thousands of micro-trades daily across major exchanges, capitalizing on market inefficiencies around the clock. The system operates without emotion — only data, precision, and speed.",
    color: "#F0B90B",
    bg: "bg-gold/10",
    stats: [
      { label: "Daily Trades", value: "10,000+" },
      { label: "Exchanges", value: "15+" },
    ],
  },
  {
    icon: ArrowLeftRight,
    title: "Cross-Exchange Arbitrage",
    tag: "Low Risk",
    description:
      "We exploit price differences for the same asset across different exchanges simultaneously, generating consistent low-risk returns. When Bitcoin is $100 cheaper on Exchange A than Exchange B, our systems execute both sides of the trade in milliseconds.",
    color: "#0ECB81",
    bg: "bg-success/10",
    stats: [
      { label: "Avg. Spread", value: "0.3–2%" },
      { label: "Daily Cycles", value: "500+" },
    ],
  },
  {
    icon: Droplets,
    title: "Liquidity Provision",
    tag: "Passive Income",
    description:
      "We provide liquidity to decentralized exchanges and earn fees from every trade that passes through our pools. Every swap made by millions of DeFi users generates a small fee — and we collect a share of all of them, 24 hours a day.",
    color: "#3B82F6",
    bg: "bg-blue-500/10",
    stats: [
      { label: "DEX Pools", value: "20+" },
      { label: "Fee Revenue", value: "Daily" },
    ],
  },
  {
    icon: Layers,
    title: "Strategic Staking",
    tag: "Compounding",
    description:
      "We stake assets across proof-of-stake networks earning validator rewards that compound over time. By running validator nodes on networks like Ethereum, Solana, and Polygon, we earn block rewards that are continuously reinvested.",
    color: "#F6465D",
    bg: "bg-danger/10",
    stats: [
      { label: "Networks", value: "8+" },
      { label: "Avg. APY", value: "5–15%" },
    ],
  },
];

export default function HowWeEarn() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Transparency
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 mb-4">
            How We Generate Returns
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Four proven strategies working simultaneously — 24 hours a day, 7
            days a week — to generate the returns we share with our investors.
          </p>
        </motion.div>

        {/* Strategy cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {strategies.map((strategy, i) => (
            <motion.div
              key={strategy.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-white/10 bg-navy-card hover:border-white/20 transition-all duration-200 group"
            >
              {/* Icon + tag */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl ${strategy.bg} flex items-center justify-center`}
                >
                  <strategy.icon
                    className="w-6 h-6"
                    style={{ color: strategy.color }}
                  />
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: strategy.color + "20",
                    color: strategy.color,
                  }}
                >
                  {strategy.tag}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-heading text-xl font-bold mb-3">
                {strategy.title}
              </h3>

              {/* Description */}
              <p className="text-muted text-sm leading-relaxed mb-5">
                {strategy.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                {strategy.stats.map(({ label, value }) => (
                  <div key={label}>
                    <p
                      className="font-mono font-bold text-lg"
                      style={{ color: strategy.color }}
                    >
                      {value}
                    </p>
                    <p className="text-muted text-xs">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 p-5 rounded-2xl border border-white/5 bg-white/[0.02] text-center"
        >
          <p className="text-muted text-xs leading-relaxed max-w-2xl mx-auto">
            <span className="text-white font-medium">
              Combined Strategy Advantage:
            </span>{" "}
            By diversifying across four independent revenue streams,
            CryptoVault reduces reliance on any single market condition.
            When trading volumes are low, staking rewards compensate. When
            markets are volatile, arbitrage opportunities increase. This
            balance is what enables us to deliver consistent returns to our
            investors across all market cycles.
          </p>
        </motion.div>
      </div>
    </section>
  );
}