"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Search, MousePointer2, Target } from "lucide-react";

const plans = [
  {
    icon: Search,
    name: "Organic Growth",
    price: "₹25,000",
    period: "/month",
    description: "Rank on Google, ChatGPT, Gemini, and AI search platforms.",
    features: [
      "Full SEO Audit & Strategy",
      "AI Search Optimization",
      "Content Strategy",
      "Technical SEO",
      "Authority Building",
      "Monthly Reporting",
    ],
    cta: "Get Started",
    popular: false,
    badge: null,
  },
  {
    icon: MousePointer2,
    name: "Google Ads",
    price: "₹20,000",
    period: "/month",
    description: "Scale profitable customer acquisition through high-intent search.",
    features: [
      "Search Campaigns",
      "Performance Max",
      "Shopping Ads",
      "Landing Page Optimization",
      "Conversion Tracking Setup",
      "Weekly Performance Reviews",
    ],
    cta: "Get Started",
    popular: true,
    badge: "Most Popular",
  },
  {
    icon: Target,
    name: "Meta Ads",
    price: "₹22,000",
    period: "/month",
    description: "Build predictable growth through Facebook & Instagram.",
    features: [
      "Creative Testing",
      "Offer & Hook Testing",
      "Audience Research",
      "Scaling Frameworks",
      "Retargeting Funnels",
      "Bi-Weekly Strategy Calls",
    ],
    cta: "Get Started",
    popular: false,
    badge: null,
  },
];

export default function Pricing() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#412FCD]/7 rounded-full blur-[120px]" />
        <div className="absolute inset-0 grid-bg opacity-30" />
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
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Simple <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Transparent, straightforward pricing. No hidden fees, no retainer
            lock-ins beyond 3 months.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl flex flex-col transition-all duration-300 ${
                plan.popular
                  ? "bg-gradient-to-b from-[#412FCD]/20 to-[#0d0d1a] border border-[#412FCD]/40 shadow-[0_0_60px_rgba(65,47,205,0.25)]"
                  : "glass-card border border-white/6 hover:border-[#412FCD]/20"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-[#412FCD] text-white text-xs font-bold rounded-full tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-7 flex flex-col gap-6 h-full">
                {/* Icon & Name */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${plan.popular ? "bg-[#412FCD]/30" : "bg-[#412FCD]/12"}`}>
                      <plan.icon size={18} className="text-[#a89fff]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/45 text-sm leading-relaxed">{plan.description}</p>

                {/* Price */}
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/40 text-sm pb-1">{plan.period}</span>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/6" />

                {/* Features */}
                <ul className="flex flex-col gap-3 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-white/65">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.popular ? "bg-[#412FCD]/30" : "bg-[#412FCD]/15"}`}>
                        <Check size={11} className="text-[#a89fff]" strokeWidth={3} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={scrollToContact}
                  className={`mt-4 w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all group ${
                    plan.popular
                      ? "bg-[#412FCD] hover:bg-[#5b47e0] text-white glow-sm"
                      : "border border-white/12 hover:border-[#412FCD]/40 text-white/70 hover:text-white hover:bg-[#412FCD]/8"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-white/35 text-sm mb-4">
            Ad budget not included. Minimum 3-month engagement recommended for optimal results.
          </p>
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 text-[#a89fff] hover:text-white text-sm font-medium transition-colors group"
          >
            Need a custom package?{" "}
            <span className="underline underline-offset-2 group-hover:no-underline">
              Let&apos;s talk
            </span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
