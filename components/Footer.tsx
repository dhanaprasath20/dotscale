"use client";

import { motion } from "framer-motion";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#080810]">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#412FCD]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 items-start">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#412FCD] flex items-center justify-center glow-sm">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-white font-bold text-lg tracking-tight">DotScale</span>
            </div>
            <p className="text-white/35 text-sm leading-relaxed max-w-xs">
              Building Ecommerce Brands From 0 → 10 → 100
            </p>
            <p className="text-white/25 text-xs">
              Ecommerce growth partner for D2C brands across India, UK, Europe, and UAE.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest">
              Navigation
            </h4>
            <div className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-sm text-white/45 hover:text-white transition-colors w-fit"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest">
              Get In Touch
            </h4>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:dhanaprasath20@gmail.com"
                className="text-sm text-white/45 hover:text-white transition-colors"
              >
                dhanaprasath20@gmail.com
              </a>
              <a
                href="https://wa.me/918220776439"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/45 hover:text-white transition-colors"
              >
                +91 82207 76439
              </a>
              <a
                href="https://calendly.com/dhanaprasath20/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#a89fff] hover:text-white transition-colors"
              >
                Book a Discovery Call →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} DotScale. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
            <span>Available for new partnerships</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
