"use client";

import { motion } from "framer-motion";
import ParticleBackground from "./ParticleBackground";

export default function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <ParticleBackground />
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            Our Story
          </span>

          <h1 className="font-heading text-5xl sm:text-6xl font-bold leading-tight mb-6">
            Built by Traders.{" "}
            <span className="text-gradient-gold">Designed for Everyone.</span>
          </h1>

          <p className="text-muted text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            We don't promise the moon. We deliver consistent, calculated,
            compounding returns — backed by technology and expertise refined
            over years of professional crypto trading.
          </p>
        </motion.div>
      </div>
    </section>
  );
}