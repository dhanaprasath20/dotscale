"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  const waLink =
    "https://wa.me/918220776439?text=Hi%20Dhana%2C%20I%20want%20to%20discuss%20growth%20for%20my%20ecommerce%20brand.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="glass rounded-2xl px-4 py-3 max-w-[220px] border border-white/8 shadow-xl"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-white/30 hover:text-white transition-colors"
            >
              <X size={12} />
            </button>
            <p className="text-xs text-white/70 leading-relaxed pr-4">
              Chat with Dhana on WhatsApp — usually replies within a few hours.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 2, type: "spring" }}
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_4px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_32px_rgba(37,211,102,0.6)] transition-shadow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} className="text-white fill-white/20" />
      </motion.a>
    </div>
  );
}
