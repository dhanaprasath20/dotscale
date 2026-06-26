"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Calendar, TrendingUp, Users, DollarSign, BarChart3 } from "lucide-react";

const trustStats = [
  { icon: Users, value: "15+", label: "Brands Worked With" },
  { icon: DollarSign, value: "₹7.5Cr+", label: "Revenue Generated" },
  { icon: TrendingUp, value: "80%", label: "Organic Growth" },
  { icon: BarChart3, value: "€1.9K→€13K", label: "MRR in 90 Days" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const openCalendly = () => {
    window.open("https://calendly.com/dhanaprasath20/30min", "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg pt-20"
    >
      {/* Background Radial Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#412FCD]/10 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#412FCD]/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-900/10 rounded-full blur-[80px]" />
      </div>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[#a89fff] border border-[#412FCD]/30 bg-[#412FCD]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#412FCD] animate-pulse" />
            Ecommerce Growth Partner · India · UK · Europe · UAE
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
        >
          Growth Partner for{" "}
          <span className="gradient-text">Ecommerce Brands</span> Ready to
          Scale From ₹3L to ₹5Cr/Month
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We help ecommerce brands grow through Meta Ads, Google Ads, AI Search,
          and Organic Growth — without wasting months on strategies that don&apos;t
          move revenue.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2 px-7 py-4 bg-[#412FCD] hover:bg-[#5b47e0] text-white font-semibold rounded-xl text-base transition-all glow"
          >
            Get a Growth Plan
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </motion.button>

          <motion.button
            onClick={openCalendly}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2 px-7 py-4 border border-white/15 hover:border-white/30 text-white font-semibold rounded-xl text-base transition-all hover:bg-white/5"
          >
            <Calendar size={18} className="text-white/60 group-hover:text-white transition-colors" />
            Book a Discovery Call
          </motion.button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {trustStats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02, y: -2 }}
              className="glass-card rounded-2xl p-5 flex flex-col items-center gap-2 cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-[#412FCD]/15 flex items-center justify-center">
                <stat.icon size={18} className="text-[#a89fff]" />
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white">
                {stat.value}
              </div>
              <div className="text-xs text-white/45 text-center leading-snug">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#080810] to-transparent pointer-events-none" />
    </section>
  );
}
