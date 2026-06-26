"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Bot,
  TrendingUp,
  Zap,
  MessageCircle,
  FlaskConical,
} from "lucide-react";

const reasons = [
  {
    icon: ShoppingCart,
    title: "Ecommerce Focused",
    description:
      "We only work with ecommerce brands. Every strategy, every test, every optimization is built for D2C and online retail.",
  },
  {
    icon: Bot,
    title: "AI Search Ready",
    description:
      "We optimize for ChatGPT, Gemini, and Perplexity — not just Google. Your brand gets discovered wherever your customers search.",
  },
  {
    icon: TrendingUp,
    title: "Performance Driven",
    description:
      "Every rupee spent is tracked. We focus on metrics that matter — ROAS, CAC, LTV, and monthly revenue.",
  },
  {
    icon: Zap,
    title: "Small Team, Fast Execution",
    description:
      "No corporate layers. No handoffs. Strategy gets implemented in days, not weeks. Speed is a growth lever.",
  },
  {
    icon: MessageCircle,
    title: "Direct Access To Strategy",
    description:
      "You work directly with the strategist, not an account manager. Full transparency on what we're doing and why.",
  },
  {
    icon: FlaskConical,
    title: "Built For Experimentation",
    description:
      "We test fast, learn fast, and scale what works. Experimentation is built into our process, not an afterthought.",
  },
];

export default function WhyDotScale() {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#412FCD]/6 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[#a89fff] border border-[#412FCD]/25 bg-[#412FCD]/8 rounded-full mb-4">
            Why DotScale
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Why Brands Choose{" "}
            <span className="gradient-text">DotScale</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            We&apos;re not a generic agency. We&apos;re a growth partner built
            specifically for ecommerce.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl p-7 bg-[#0d0d1a]/80 border border-white/6 hover:border-[#412FCD]/25 transition-all duration-300 cursor-default"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#412FCD]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-[#412FCD]/12 flex items-center justify-center mb-5 group-hover:bg-[#412FCD]/20 transition-colors duration-300">
                  <reason.icon size={22} className="text-[#a89fff]" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2.5">
                  {reason.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
