"use client";

import { copy } from "@/lib/copy";

// CTA SECUNDARIO — NO abre checkout ni dispara InitiateCheckout.
// Regla (2026-07-19): el ÚNICO botón que va a checkout y dispara IC es FinalCta (#final-cta-section),
// el que muestra la oferta completa. Los demás CTAs solo hacen scroll a esa sección para no
// duplicar el evento InitiateCheckout ni ensuciar la señal del pixel. Ver [[Publicación y Pauta]].
export default function Closing() {
  const { closing } = copy;

  const scrollToOffer = (e) => {
    e.preventDefault();
    if (typeof document === "undefined") return;
    const el = document.getElementById("final-cta-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="w-full bg-brand-greenDark bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-greenDeep/35 via-brand-greenDark to-brand-greenDark text-brand-cream py-16 md:py-24 px-5 md:px-8 text-center relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block text-[12px] uppercase tracking-wide font-semibold text-brand-orange mb-4">
          {closing.eyebrow}
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-5">{closing.headline}</h2>
        <p className="text-[16px] md:text-[18px] text-brand-cream/85 leading-relaxed mb-9 max-w-2xl mx-auto">
          {closing.text}
        </p>
        <a
          href="#final-cta-section"
          onClick={scrollToOffer}
          className="inline-block bg-brand-orange hover:brightness-110 hover:shadow-2xl text-white font-bold text-[18px] md:text-[20px] px-9 py-5 rounded-xl shadow-xl border-b-4 border-[#C0563F] transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
        >
          {closing.button}
        </a>
        <p className="text-[14px] text-brand-cream/70 mt-5">{closing.reassurance}</p>
      </div>
    </section>
  );
}
