"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { getWhatsAppLink } from "@/lib/site";

const whatsappMessage =
  "Halo Inside Code, saya ingin berdiskusi tentang website atau sistem digital untuk usaha saya.";

export function FloatingWhatsApp() {
  const reduceMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("mulai-proyek");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.15 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {hidden ? null : (
        <motion.a
          href={getWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat dengan Inside Code lewat WhatsApp"
          initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{
            duration: reduceMotion ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed bottom-4 right-4 z-[70] inline-flex items-center gap-2.5 border border-ink/25 bg-lime px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink transition-colors duration-300 hover:bg-ink hover:text-lime sm:bottom-6 sm:right-6 sm:px-5"
        >
          <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
