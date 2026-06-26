"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, BarChart3, Zap, Globe, ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    brand: "MirrorZone",
    location: "Ireland",
    icon: TrendingUp,
    result: "€1900 → €13,000 MRR",
    subResult: "in 3 Months",
    description:
      "Helped scale an ecommerce brand from early-stage revenue to predictable monthly growth through performance marketing and growth systems.",
    service: "Performance Marketing",
    metric: "6.8x",
    metricLabel: "MRR Growth",
    color: "#412FCD",
    featured: true,
  },
  {
    brand: "Hayyan Oils",
    location: "India",
    icon: BarChart3,
    result: "ROAS 4.6X → 5.8X",
    subResult: "First Month",
    description:
      "Improved profitability in the first month and helped the brand generate orders from ChatGPT visibility.",
    service: "Google Ads + AI SEO",
    metric: "+26%",
    metricLabel: "ROAS Improvement",
    color: "#412FCD",
    featured: false,
  },
  {
    brand: "The Windoors",
    location: "India",
    icon: Users,
    result: "2,000 → 11,000",
    subResult: "Followers",
    description:
      "Grew social media presence organically within four months through content strategy and authority building.",
    service: "Organic Growth",
    metric: "5.5x",
    metricLabel: "Follower Growth",
    color: "#412FCD",
    featured: false,
  },
  {
    brand: "Nuego Fashion",
    location: "UAE",
    icon: Zap,
    result: "5X ROAS",
    subResult: "Achieved",
    description:
      "Scaled customer acquisition for a UAE-based fashion brand through targeted performance campaigns.",
    service: "Meta Ads",
    metric: "5X",
    metricLabel: "Return on Ad Spend",
    color: "#412FCD",
    featured: false,
  },
  {
    brand: "The Indian Motif",
    location: "India",
    icon: Globe,
    result: "80% Organic",
    subResult: "Growth",
    description:
      "Increased organic visibility and traffic through SEO-led growth and AI search optimization.",
    service: "SEO + Content",
    metric: "80%",
    metricLabel: "Organic Growth",
    color: "#412FCD",
    featured: false,
  },
];

export default function Results() {
  return (
    <section id="results" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#412FCD]/6 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-purple-900/5 rounded-full blur-[80px]" />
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
            Results
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Real Growth for{" "}
            <span className="gradient-text">Real Brands</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Case studies from brands we&apos;ve worked with across India, Ireland,
            UAE, and international markets.
          </p>
        </motion.div>

        {/* Featured Case Study */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-6"
        >
          <div className="relative rounded-3xl overflow-hidden gradient-border p-1">
            <div className="relative rounded-[22px] bg-gradient-to-br from-[#0d0d1a] via-[#0f0f24] to-[#080810] p-8 lg:p-12">
              {/* Glow */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#412FCD]/60 to-transparent" />
              <div className="absolute top-8 right-8 w-48 h-48 bg-[#412FCD]/10 rounded-full blur-[60px]" />

              <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-2.5 py-1 text-[10px] font-bold tracking-widest text-[#412FCD] bg-[#412FCD]/10 rounded-full border border-[#412FCD]/25 uppercase">
                      Featured
                    </span>
                    <span className="text-xs text-white/40">{caseStudies[0].location}</span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    {caseStudies[0].brand}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-md">
                    {caseStudies[0].description}
                  </p>
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg text-sm text-white/60 border border-white/8">
                    {caseStudies[0].service}
                  </span>
                </div>

                <div className="flex flex-col items-start lg:items-end">
                  <div className="text-5xl lg:text-6xl font-bold text-white mb-2">
                    {caseStudies[0].result}
                  </div>
                  <div className="text-white/40 text-lg mb-6">{caseStudies[0].subResult}</div>
                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 rounded-xl bg-[#412FCD]/15 border border-[#412FCD]/25">
                      <div className="text-2xl font-bold text-[#a89fff]">{caseStudies[0].metric}</div>
                      <div className="text-xs text-white/40">{caseStudies[0].metricLabel}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Grid Case Studies */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {caseStudies.slice(1).map((study, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-card rounded-2xl p-6 flex flex-col gap-4 group cursor-default hover:border-[#412FCD]/20 border border-transparent transition-all duration-300"
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#412FCD]/12 flex items-center justify-center group-hover:bg-[#412FCD]/20 transition-colors">
                  <study.icon size={18} className="text-[#a89fff]" />
                </div>
                <div className="flex items-center gap-1 text-[10px] text-white/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60" />
                  {study.location}
                </div>
              </div>

              {/* Brand */}
              <div>
                <h3 className="font-bold text-white text-base mb-0.5">{study.brand}</h3>
                <span className="text-[10px] text-white/35 uppercase tracking-wider">{study.service}</span>
              </div>

              {/* Result */}
              <div className="mt-auto">
                <div className="text-xl font-bold text-white">{study.result}</div>
                <div className="text-xs text-white/40">{study.subResult}</div>
              </div>

              {/* Description */}
              <p className="text-xs text-white/40 leading-relaxed">{study.description}</p>

              {/* Metric Badge */}
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <span className="text-xs text-white/30">{study.metricLabel}</span>
                <span className="text-sm font-bold text-[#a89fff]">{study.metric}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/15 hover:border-[#412FCD]/40 rounded-xl text-sm font-semibold text-white/70 hover:text-white transition-all hover:bg-[#412FCD]/8 group"
          >
            Want Results Like These?
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
