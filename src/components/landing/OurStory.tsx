"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Users, TrendingUp, Award } from "lucide-react";

const milestones = [
  {
    year: "2019",
    title: "Founded",
    description:
      "A collective of professional crypto traders, quantitative analysts, and blockchain engineers came together with one mission — democratize access to institutional-grade crypto investment.",
  },
  {
    year: "2020",
    title: "First 1,000 Investors",
    description:
      "Despite a volatile market year, CryptoVault delivered consistent returns to our first cohort of investors, proving our algorithmic strategies could weather any market condition.",
  },
  {
    year: "2022",
    title: "Global Expansion",
    description:
      "Expanded operations across 40+ countries, onboarding thousands of retail investors who previously had no access to professional-grade crypto investment strategies.",
  },
  {
    year: "2024",
    title: "12,400+ Active Investors",
    description:
      "Today, CryptoVault manages portfolios for over 12,400 active investors worldwide, with a 98.7% payout success rate and $45M+ in total returns delivered.",
  },
];

const stats = [
  { icon: Globe, value: "40+", label: "Countries" },
  { icon: Users, value: "12,400+", label: "Active Investors" },
  { icon: TrendingUp, value: "$45M+", label: "Total Payouts" },
  { icon: Award, value: "98.7%", label: "Payout Success Rate" },
];

export default function OurStory() {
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
            Who We Are
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 mb-4">
            Our Story
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            CryptoVault was founded in 2019 by a collective of professional
            crypto traders, quantitative analysts, and blockchain engineers who
            saw a fundamental gap in the market.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl border border-white/10 bg-navy-card"
            >
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-gold" />
              </div>
              <p className="font-heading font-bold text-3xl text-white mb-1">
                {value}
              </p>
              <p className="text-muted text-sm">{label}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/30 via-gold/10 to-transparent" />

          <div className="space-y-12">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-start gap-8 ${
                  i % 2 === 0
                    ? "sm:flex-row"
                    : "sm:flex-row-reverse"
                } flex-row`}
              >
                {/* Content */}
                <div className="flex-1 ml-12 sm:ml-0">
                  <div
                    className={`p-6 rounded-2xl border border-white/10 bg-navy-card ${
                      i % 2 === 0 ? "sm:mr-12" : "sm:ml-12"
                    }`}
                  >
                    <span className="text-gold font-mono font-bold text-sm">
                      {milestone.year}
                    </span>
                    <h3 className="font-heading text-xl font-bold mt-1 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold ring-4 ring-gold/20 mt-6" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}