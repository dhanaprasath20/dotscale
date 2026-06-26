"use client";

import { motion } from "framer-motion";
import { Globe, TrendingUp, Users, Lightbulb, MapPin } from "lucide-react";

const highlights = [
  { icon: Users, label: "15+ Ecommerce Brands", value: "Worked With" },
  { icon: TrendingUp, label: "₹7.5Cr+", value: "Revenue Generated" },
  { icon: Globe, label: "International", value: "Client Experience" },
  { icon: Lightbulb, label: "Early AI Search", value: "Adoption" },
];

const markets = ["India", "Ireland", "UAE", "International"];

export default function Founder() {
  return (
    <section id="founder" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/2 right-0 w-[600px] h-[500px] bg-[#412FCD]/7 rounded-full blur-[120px] -translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-semibold text-[#a89fff] border border-[#412FCD]/25 bg-[#412FCD]/8 rounded-full mb-6">
              Founder
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
              Built By Someone{" "}
              <span className="gradient-text">Obsessed With Growth</span>
            </h2>

            <div className="space-y-5 text-white/55 text-base leading-relaxed mb-8">
              <p>
                DotScale was built by{" "}
                <span className="text-white font-semibold">Dhana Prasath</span>,
                an ecommerce growth marketer who believes growth comes from
                creativity, experimentation, and execution — not playbooks.
              </p>
              <p>
                Instead of working with every business, DotScale partners with
                ecommerce brands willing to test new ideas and move fast. We
                don&apos;t do slow.
              </p>
              <p>
                Dhana currently serves as{" "}
                <span className="text-white font-medium">
                  Head of Growth at a Startup Singam-funded D2C brand
                </span>{" "}
                and has worked with brands across India, Ireland, UAE, and
                international markets.
              </p>
            </div>

            {/* Markets */}
            <div className="flex flex-wrap gap-2 mb-8">
              {markets.map((market) => (
                <span
                  key={market}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/60 border border-white/8 rounded-lg bg-white/3"
                >
                  <MapPin size={10} className="text-[#a89fff]" />
                  {market}
                </span>
              ))}
            </div>

            {/* CTA */}
            <motion.button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3.5 bg-[#412FCD] hover:bg-[#5b47e0] text-white font-semibold rounded-xl text-sm transition-all glow-sm"
            >
              Work With Dhana
            </motion.button>
          </motion.div>

          {/* Right - Stats/Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {/* Name Card */}
            <div className="gradient-border rounded-2xl p-7 mb-2">
              <div className="flex items-start gap-5">
                {/* Avatar Placeholder */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#412FCD] to-[#2d1fa0] flex items-center justify-center shrink-0">
                  <span className="text-2xl font-bold text-white">D</span>
                </div>

                <div>
                  <div className="text-white font-bold text-xl mb-0.5">
                    Dhana Prasath
                  </div>
                  <div className="text-white/45 text-sm mb-3">
                    Founder & Ecommerce Growth Marketer
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs text-white/40">
                      Currently: Head of Growth @ Startup Singam D2C Brand
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlight Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="glass-card rounded-2xl p-5 flex flex-col gap-3 cursor-default"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#412FCD]/12 flex items-center justify-center">
                    <h.icon size={16} className="text-[#a89fff]" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{h.label}</div>
                    <div className="text-white/40 text-xs">{h.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <div className="glass-card rounded-2xl p-6 border-l-2 border-[#412FCD]">
              <p className="text-white/60 text-sm italic leading-relaxed">
                &ldquo;Growth isn&apos;t about spending more — it&apos;s about testing smarter,
                scaling faster, and building systems that compound over time.&rdquo;
              </p>
              <div className="mt-3 text-xs text-white/30">— Dhana Prasath</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
