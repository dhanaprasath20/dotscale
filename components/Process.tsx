"use client";

import { motion } from "framer-motion";
import { Phone, Search, Rocket, BarChart3 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Discovery Call",
    description:
      "Understand your business, goals, and growth bottlenecks. We learn where you are and where you want to be.",
    duration: "30 mins",
    color: "#412FCD",
  },
  {
    number: "02",
    icon: Search,
    title: "Growth Audit",
    description:
      "Identify opportunities across ads, SEO, AI search, and conversion. We find what&apos;s holding your brand back.",
    duration: "3-5 days",
    color: "#5b47e0",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Execution",
    description:
      "Launch campaigns, optimize performance, and test aggressively. Speed matters. We move fast.",
    duration: "Week 1+",
    color: "#7a66f0",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Scale",
    description:
      "Double down on what works and build predictable growth systems. Systematic scaling, not guesswork.",
    duration: "Ongoing",
    color: "#a89fff",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] bg-[#412FCD]/6 rounded-full blur-[100px]" />
        <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-purple-900/5 rounded-full blur-[80px]" />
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
            Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            How We <span className="gradient-text">Work</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            A proven 4-step process that takes your brand from where it is to
            where it needs to be.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector Line - Desktop */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#412FCD]/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group flex flex-col items-start lg:items-center lg:text-center gap-5"
              >
                {/* Icon Circle */}
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-[#0d0d1a] border border-white/8 flex items-center justify-center group-hover:border-[#412FCD]/40 group-hover:bg-[#412FCD]/10 transition-all duration-300 z-10 relative">
                    <step.icon size={22} style={{ color: step.color }} />
                  </div>
                  {/* Step Number */}
                  <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#412FCD] flex items-center justify-center z-20">
                    <span className="text-[9px] font-bold text-white">{i + 1}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 lg:justify-center">
                    <span className="text-[10px] font-bold text-[#412FCD] tracking-widest">{step.number}</span>
                    <span className="text-[10px] text-white/30 border border-white/8 rounded px-1.5 py-0.5">{step.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p
                    className="text-sm text-white/45 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: step.description }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 glass-card rounded-2xl border border-white/8">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-sm text-white/60">
              Most brands see initial results within{" "}
              <span className="text-white font-semibold">30 days</span> of engagement
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
