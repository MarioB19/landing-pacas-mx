import { copy } from "@/lib/copy";
import { Star } from "lucide-react";

// Renderiza solo si hay testimonios REALES cargados en copy.testimonials.items.
// No se inventan testimonios; permanece vacío hasta tener reseñas reales.
function Stars({ rating = 5 }) {
  return (
    <div className="flex gap-0.5 mb-3" aria-label={`${rating} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={
            i <= rating
              ? "w-4 h-4 fill-brand-orange text-brand-orange"
              : "w-4 h-4 text-gray-300"
          }
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { testimonials } = copy;
  if (!testimonials.items || testimonials.items.length === 0) return null;

  const n = testimonials.items.length;
  const avg =
    Math.round((testimonials.items.reduce((a, t) => a + (t.rating || 5), 0) / n) * 10) / 10;

  return (
    <section className="w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-mint/20 via-white to-white py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-extrabold text-brand-greenDark text-center mb-3">
          {testimonials.headline}
        </h2>

        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-brand-orange text-brand-orange" />
            ))}
          </div>
          <span className="text-[15px] font-bold text-brand-greenDark">
            {avg.toFixed(1)}
          </span>
          <span className="text-[14px] text-gray-500">
            {testimonials.ratingLabel || `de ${n} reseñas`}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {testimonials.items.map((t, i) => (
            <div
              key={i}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-7 border border-brand-green/10 flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all duration-350 ease-out hover:border-brand-green/20"
            >
              <Stars rating={t.rating || 5} />
              <p className="text-[15px] text-gray-700 italic mb-4 flex-1">“{t.quote}”</p>
              <p className="text-[14px] font-bold text-brand-greenDark">{t.name}</p>
              <p className="text-[13px] text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
