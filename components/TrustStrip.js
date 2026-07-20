import { Star, ShieldCheck, Zap, BadgeCheck } from "lucide-react";

const ITEMS = [
  { icon: Star, label: "4.9/5 · 10 reseñas", gold: true },
  { icon: BadgeCheck, label: "Pago único, sin suscripción" },
  { icon: ShieldCheck, label: "Garantía de 7 días" },
  { icon: Zap, label: "Acceso inmediato por correo" },
];

export default function TrustStrip() {
  return (
    <section className="w-full bg-gradient-to-r from-brand-mint via-[#EEF2F9] to-brand-mint border-y border-brand-green/10 py-4 px-5 shadow-sm">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {ITEMS.map(({ icon: Icon, label, gold }, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-2.5 text-[13px] md:text-[14.5px] font-semibold text-brand-greenDark hover:scale-[1.02] transition-transform duration-300 cursor-default"
          >
            <Icon className={`w-4.5 h-4.5 animate-pulse ${gold ? "fill-brand-gold text-brand-gold" : "text-brand-orange"}`} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
