"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { UserPlus, Package, Wallet, TrendingUp } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Sign up with your email in under 60 seconds. No KYC, no lengthy verification — just your email and a password.",
  },
  {
    step: "02",
    icon: Package,
    title: "Choose a Package",
    description:
      "Browse our five investment tiers. Each package shows the minimum investment, expected return, and duration upfront.",
  },
  {
    step: "03",
    icon: Wallet,
    title: "Send Crypto",
    description:
      "Send BTC or USDT TRC20 to the wallet address assigned to your package. Scan the QR code for easy transfer.",
  },
  {
    step: "04",
    icon: TrendingUp,
    title: "Watch It Grow",
    description:
      "Track your live balance in real-time on your dashboard. Returns are credited at the end of your investment period.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 relative">
      {/* Background accent */}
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
            Simple Process
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 mb-4">
            How It Works
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Start investing in four simple steps. No prior crypto experience
            required.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative text-center"
            >
              {/* Icon circle */}
              <div className="relative inline-flex mb-5">
                <div className="w-20 h-20 rounded-full bg-navy-card border border-white/10 flex items-center justify-center relative z-10">
                  <step.icon className="w-8 h-8 text-gold" />
                </div>
                {/* Step number */}
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gold text-navy text-xs font-bold flex items-center justify-center font-mono">
                  {i + 1}
                </div>
              </div>

              <h3 className="font-heading font-semibold text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}