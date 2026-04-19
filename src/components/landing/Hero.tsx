"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, Lock } from "lucide-react";
import ParticleBackground from "./ParticleBackground";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const badges = [
  { icon: Shield, label: "Secure & Verified" },
  { icon: TrendingUp, label: "Up to 100% ROI" },
  { icon: Lock, label: "Non-Custodial" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle animation background */}
      <ParticleBackground />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Top badge */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/20 bg-gold/5 text-gold text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          Now accepting BTC & USDT TRC20
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
        >
          Grow Your Crypto{" "}
          <span className="relative">
            <span className="text-gradient-gold">Exponentially</span>
            {/* Underline accent */}
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 8"
              fill="none"
            >
              <path
                d="M0 4 Q75 0 150 4 Q225 8 300 4"
                stroke="#F0B90B"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Institutional-grade crypto investment packages with verified returns.
          Select a plan, send crypto, and watch your portfolio grow — fully
          transparent, on-chain.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/packages"
            className="group flex items-center gap-2 bg-gold text-navy font-semibold px-8 py-4 rounded-full hover:bg-gold-light transition-all duration-200 hover:scale-105 active:scale-95 shadow-gold text-base"
          >
            View Investment Packages
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <Link
            href="/sign-up"
            className="flex items-center gap-2 border border-white/10 text-white font-medium px-8 py-4 rounded-full hover:border-gold/30 hover:bg-white/5 transition-all duration-200 text-base"
          >
            Create Free Account
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {badges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-sm text-muted"
            >
              <div className="w-7 h-7 rounded-full bg-gold/10 flex items-center justify-center">
                <Icon className="w-3.5 h-3.5 text-gold" />
              </div>
              {label}
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted/60 tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-gold/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}