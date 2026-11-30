"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppLink } from "@/lib/site";

const whatsappMessage =
  "Halo Inside Code, saya ingin berdiskusi tentang website atau sistem digital untuk usaha saya.";

export function FloatingWhatsApp() {
  const reduceMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Hide over the inquiry form and the footer legal row so nothing overlaps.
    const targets = [
      document.getElementById("mulai-proyek"),
      document.querySelector("footer"),
    ].filter((node): node is HTMLElement => node !== null);

    if (targets.length === 0) return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setHidden(visible.size > 0);
      },
      { threshold: 0.15 },
    );

    targets.forEach((target) => observer.observe(target));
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
          onClick={() =>
            trackEvent("whatsapp_click", {
              location: "floating_button",
            })
          }
          initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{
            duration: reduceMotion ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed bottom-4 right-4 z-[70] inline-flex items-center gap-2.5 border border-white/25 bg-ink px-4 py-3 font-mono text-label font-medium uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:border-lime/70 hover:text-lime sm:bottom-6 sm:right-6 sm:px-5"
        >
          <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
