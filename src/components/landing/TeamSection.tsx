"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Linkedin, Twitter } from "lucide-react";

const team = [
  {
    name: "James K.",
    title: "Chief Executive Officer",
    bio: "15+ years in quantitative finance and crypto trading. Former head of algorithmic trading at a London-based hedge fund.",
    initials: "JK",
    color: "#F0B90B",
  },
  {
    name: "Sarah M.",
    title: "Chief Technology Officer",
    bio: "Blockchain architect with 10+ years building high-frequency trading systems. Core contributor to two major DeFi protocols.",
    initials: "SM",
    color: "#0ECB81",
  },
  {
    name: "David O.",
    title: "Head of Trading",
    bio: "12+ years executing institutional crypto trades across global markets. Specialist in cross-exchange arbitrage and market microstructure.",
    initials: "DO",
    color: "#3B82F6",
  },
  {
    name: "Rachel T.",
    title: "Chief Risk Officer",
    bio: "Former risk analyst at a top-tier investment bank. Built CryptoVault's proprietary risk management framework from the ground up.",
    initials: "RT",
    color: "#F6465D",
  },
];

export default function TeamSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            The Team
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-3 mb-4">
            The Minds Behind CryptoVault
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            A collective of seasoned professionals with decades of combined
            experience in crypto trading, quantitative finance, and blockchain
            engineering.
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group p-6 rounded-2xl border border-white/10 bg-navy-card hover:border-white/20 hover:-translate-y-1 transition-all duration-200 text-center"
            >
              {/* Avatar */}
              <div className="relative w-20 h-20 mx-auto mb-4">
                <div
                  className="w-full h-full rounded-full flex items-center justify-center text-2xl font-bold font-heading"
                  style={{
                    backgroundColor: member.color + "20",
                    color: member.color,
                    boxShadow: `0 0 30px ${member.color}30`,
                  }}
                >
                  {member.initials}
                </div>
                {/* Online indicator */}
                <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-success border-2 border-navy-card" />
              </div>

              {/* Info */}
              <h3 className="font-heading font-bold text-lg mb-1">
                {member.name}
              </h3>
              <p
                className="text-xs font-semibold mb-3 tracking-wide"
                style={{ color: member.color }}
              >
                {member.title}
              </p>
              <p className="text-muted text-xs leading-relaxed mb-4">
                {member.bio}
              </p>

              {/* Social links — anonymous so no real links */}
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                  <Linkedin className="w-3.5 h-3.5 text-muted" />
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                  <Twitter className="w-3.5 h-3.5 text-muted" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Culture note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              title: "Privacy First",
              description:
                "Our team operates with discretion by design. In the world of high-frequency trading, anonymity is a competitive advantage — not a weakness.",
            },
            {
              title: "Results Driven",
              description:
                "We are judged by one metric: consistent returns for our investors. Every decision, every strategy, every hire is evaluated against this standard.",
            },
            {
              title: "Always Accountable",
              description:
                "Every transaction is verifiable on-chain. Our investors can check wallet balances in real time. We have nothing to hide and everything to prove.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl border border-white/5 bg-white/[0.02] text-center"
            >
              <div className="w-2 h-2 rounded-full bg-gold mx-auto mb-3" />
              <h4 className="font-heading font-semibold text-base mb-2">
                {item.title}
              </h4>
              <p className="text-muted text-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}