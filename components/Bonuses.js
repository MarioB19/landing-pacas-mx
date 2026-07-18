import { copy } from "@/lib/copy";
import { Gift } from "lucide-react";

export default function Bonuses() {
  const { bonuses } = copy;
  return (
    <section className="w-full bg-brand-greenDark bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-brand-greenDeep/30 via-brand-greenDark to-brand-greenDark text-brand-cream py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <span className="inline-block text-[12px] uppercase tracking-wider font-extrabold text-brand-greenDark bg-brand-orange rounded-full px-5 py-1.5 mb-5 shadow-lg shadow-brand-orange/10">
          {bonuses.badge}
        </span>
        <h2 className="text-3xl md:text-4.5xl font-extrabold mb-12">{bonuses.headline}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {bonuses.items.map((item, i) => (
            <div
              key={i}
              className="group bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl p-7 text-left hover:border-white/25 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:bg-white/[0.06]"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-orange/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-brand-orange/30 transition-all duration-300">
                <Gift className="w-6 h-6 text-brand-orange" strokeWidth={2} />
              </div>
              <h3 className="text-[18px] font-bold mb-2 text-brand-cream">{item.title}</h3>
              <p className="text-[15px] text-brand-cream/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="text-[14px] text-brand-cream/70 mt-9">{bonuses.footnote}</p>
      </div>
    </section>
  );
}
