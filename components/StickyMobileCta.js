"use client";

import { useState, useEffect } from "react";

// CTA fija en móvil — SECUNDARIO. NO abre checkout ni dispara InitiateCheckout.
// Regla (2026-07-19): el único CTA que va a checkout y dispara IC es FinalCta (#final-cta-section),
// el de la oferta completa. Este solo hace scroll a esa sección. Ver [[Publicación y Pauta]].
export default function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Aparece tras un poco de scroll (no tapa el hero de entrada).
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToOffer = (e) => {
    e.preventDefault();
    if (typeof document === "undefined") return;
    const el = document.getElementById("final-cta-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-brand-green/15 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-4 py-3 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="leading-tight">
          <p className="text-[12px] text-gray-400 line-through">$499</p>
          <p className="text-[20px] font-black text-brand-green -mt-0.5">$129 MXN</p>
        </div>
        <a
          href="#final-cta-section"
          onClick={scrollToOffer}
          className="flex-1 text-center bg-brand-orange hover:brightness-110 text-white font-bold text-[16px] px-4 py-3.5 rounded-xl shadow-lg border-b-4 border-[#C0563F] transition cursor-pointer"
        >
          Quiero mis precios
        </a>
      </div>
    </div>
  );
}
