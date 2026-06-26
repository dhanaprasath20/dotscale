"use client";

import { motion, type Variants } from "framer-motion";
import { Search, MousePointer2, Target, Check, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Organic Growth",
    description:
      "Rank on Google, ChatGPT, Gemini, Perplexity, and the next generation of AI-powered search platforms.",
    features: [
      "SEO",
      "AI Search Optimization",
      "Content Strategy",
      "Technical SEO",
      "Authority Building",
    ],
    price: "₹25,000/month",
    accentColor: "#412FCD",
    badge: "AI-Ready",
  },
  {
    icon: MousePointer2,
    title: "Google Ads",
    description:
      "Scale profitable customer acquisition through high-intent search traffic.",
    features: [
      "Search Campaigns",
      "Performance Max",
      "Shopping Ads",
      "Landing Page Optimization",
      "Conversion Tracking",
    ],
    price: "₹20,000/month",
    accentColor: "#412FCD",
    badge: "High ROI",
  },
  {
    icon: Target,
    title: "Meta Ads",
    description:
      "Build predictable growth through Facebook and Instagram advertising.",
    features: [
      "Creative Testing",
      "Offer Testing",
      "Audience Research",
      "Scaling Frameworks",
      "Retargeting",
    ],
    price: "₹22,000/month",
    accentColor: "#412FCD",
    badge: "Proven",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Services() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#412FCD]/5 rounded-full blur-[100px]" />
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
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Everything Your Ecommerce Brand
            <br className="hidden sm:block" />
            <span className="gradient-text"> Needs To Grow</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Performance-driven services built specifically for ecommerce brands
            ready to scale.
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              className="gradient-border group relative rounded-2xl p-7 flex flex-col gap-6 cursor-default transition-all duration-300 hover:shadow-[0_20px_60px_rgba(65,47,205,0.2)]"
            >
              {/* Badge */}
              <div className="absolute top-5 right-5">
                <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#412FCD] bg-[#412FCD]/10 rounded-full border border-[#412FCD]/20 uppercase">
                  {service.badge}
                </span>
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#412FCD]/15 flex items-center justify-center group-hover:bg-[#412FCD]/25 transition-colors">
                <service.icon size={22} className="text-[#a89fff]" />
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/5" />

              {/* Features */}
              <ul className="flex flex-col gap-2.5">
                {service.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2.5 text-sm text-white/70">
                    <div className="w-5 h-5 rounded-full bg-[#412FCD]/20 flex items-center justify-center shrink-0">
                      <Check size={11} className="text-[#a89fff]" strokeWidth={3} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Price & CTA */}
              <div className="mt-auto pt-4">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <div className="text-[10px] text-white/30 uppercase tracking-widest mb-1">Starting from</div>
                    <div className="text-xl font-bold text-white">{service.price}</div>
                  </div>
                </div>
                <button
                  onClick={scrollToContact}
                  className="w-full py-3 border border-white/10 hover:border-[#412FCD]/50 hover:bg-[#412FCD]/10 rounded-xl text-sm font-semibold text-white/70 hover:text-white transition-all flex items-center justify-center gap-2 group"
                >
                  Get Started
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
