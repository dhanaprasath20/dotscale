"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Calendar, Send, CheckCircle2 } from "lucide-react";

const contactMethods = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 82207 76439",
    href: "https://wa.me/918220776439?text=Hi%20Dhana%2C%20I%20want%20to%20discuss%20growth%20for%20my%20ecommerce%20brand.",
    color: "#25D366",
    description: "Chat directly",
  },
  {
    icon: Mail,
    label: "Email",
    value: "dhanaprasath20@gmail.com",
    href: "mailto:dhanaprasath20@gmail.com",
    color: "#a89fff",
    description: "Drop a message",
  },
  {
    icon: Calendar,
    label: "Book a Call",
    value: "30-min Discovery Call",
    href: "https://calendly.com/dhanaprasath20/30min",
    color: "#412FCD",
    description: "Schedule on Calendly",
  },
];

const revenueRanges = [
  "Under ₹3L/month",
  "₹3L - ₹10L/month",
  "₹10L - ₹50L/month",
  "₹50L - ₹1Cr/month",
  "₹1Cr - ₹5Cr/month",
  "Above ₹5Cr/month",
];

type FormState = {
  name: string;
  brandName: string;
  website: string;
  monthlyRevenue: string;
  email: string;
  phone: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    brandName: "",
    website: "",
    monthlyRevenue: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission (replace with actual API call)
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#412FCD]/8 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold text-[#a89fff] border border-[#412FCD]/25 bg-[#412FCD]/8 rounded-full mb-4">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Let&apos;s Talk <span className="gradient-text">Growth</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
            If you&apos;re running an ecommerce brand between ₹3L and ₹5Cr/month
            and looking for a growth partner, let&apos;s talk.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left - Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-4">
              {contactMethods.map((method, i) => (
                <motion.a
                  key={i}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4, scale: 1.01 }}
                  className="group flex items-center gap-4 p-5 glass-card rounded-2xl border border-white/6 hover:border-[#412FCD]/25 transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                    style={{ background: `${method.color}15` }}
                  >
                    <method.icon size={20} style={{ color: method.color }} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold tracking-wider text-white/30 uppercase">
                        {method.label}
                      </span>
                      <span className="text-[10px] text-white/20">{method.description}</span>
                    </div>
                    <span className="text-white font-semibold text-sm group-hover:text-[#a89fff] transition-colors">
                      {method.value}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Info box */}
            <div className="glass-card rounded-2xl p-6 border border-white/6 mt-2">
              <h4 className="text-white font-semibold mb-2 text-sm">
                Who DotScale works with
              </h4>
              <ul className="space-y-2">
                {[
                  "Ecommerce brands doing ₹3L+ per month",
                  "D2C brands in India, UK, Europe, UAE",
                  "Brands willing to test and move fast",
                  "Founders who want growth, not reports",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/45">
                    <div className="w-1 h-1 rounded-full bg-[#412FCD]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-2xl p-10 text-center border border-[#412FCD]/20"
              >
                <div className="w-16 h-16 rounded-full bg-[#412FCD]/20 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={32} className="text-[#a89fff]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Message Sent!
                </h3>
                <p className="text-white/50 text-sm mb-6">
                  Dhana will get back to you within 24 hours. You can also book
                  a call directly on Calendly for faster scheduling.
                </p>
                <a
                  href="https://calendly.com/dhanaprasath20/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#412FCD] text-white text-sm font-semibold rounded-xl hover:bg-[#5b47e0] transition-colors"
                >
                  <Calendar size={16} />
                  Book a Call Now
                </a>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="gradient-border rounded-2xl"
              >
                <div className="p-7 lg:p-8 flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className="w-full px-4 py-3 bg-white/4 border border-white/8 rounded-xl text-white placeholder-white/20 text-sm transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                        Brand Name *
                      </label>
                      <input
                        type="text"
                        name="brandName"
                        required
                        value={form.brandName}
                        onChange={handleChange}
                        placeholder="Your Brand"
                        className="w-full px-4 py-3 bg-white/4 border border-white/8 rounded-xl text-white placeholder-white/20 text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Website
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={form.website}
                      onChange={handleChange}
                      placeholder="https://yourbrand.com"
                      className="w-full px-4 py-3 bg-white/4 border border-white/8 rounded-xl text-white placeholder-white/20 text-sm transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Monthly Revenue *
                    </label>
                    <select
                      name="monthlyRevenue"
                      required
                      value={form.monthlyRevenue}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#0d0d1a] border border-white/8 rounded-xl text-white text-sm transition-all appearance-none cursor-pointer"
                    >
                      <option value="" disabled className="text-white/30">
                        Select revenue range
                      </option>
                      {revenueRanges.map((r) => (
                        <option key={r} value={r} className="bg-[#0d0d1a]">
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@brand.com"
                        className="w-full px-4 py-3 bg-white/4 border border-white/8 rounded-xl text-white placeholder-white/20 text-sm transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 9876543210"
                        className="w-full px-4 py-3 bg-white/4 border border-white/8 rounded-xl text-white placeholder-white/20 text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your brand, current challenges, and growth goals..."
                      className="w-full px-4 py-3 bg-white/4 border border-white/8 rounded-xl text-white placeholder-white/20 text-sm resize-none transition-all"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-[#412FCD] hover:bg-[#5b47e0] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-sm transition-all glow flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Get a Growth Plan
                      </>
                    )}
                  </motion.button>

                  <p className="text-center text-xs text-white/25">
                    No spam. No cold pitches. Just a real conversation about growth.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
