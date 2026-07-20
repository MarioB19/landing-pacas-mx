"use client";

import { useState, useMemo, useEffect } from "react";
import { calcularPaca, formatoMXN } from "@/lib/calculo";
import { copy } from "@/lib/copy";
import { Sparkles, ArrowRight } from "lucide-react";

// Mismo checkout que FinalCta (plataforma Inovaris + Stripe).
const BASE_CHECKOUT_URL = "https://plataforma.inovaris.online/checkout/pacas-mx";

export default function DemoCalculadora() {
  const { demo } = copy;
  const [costoPaca, setCostoPaca] = useState("3500");
  const [prendas, setPrendas] = useState("150");
  const [precioActual, setPrecioActual] = useState("");
  const [checkoutUrl, setCheckoutUrl] = useState(BASE_CHECKOUT_URL);

  // Propaga src/fbclid al checkout (igual que FinalCta) para no perder atribución.
  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      let src = params.get("src") || localStorage.getItem("hotmart_src");
      let fbclid = params.get("fbclid") || localStorage.getItem("hotmart_fbclid");
      if (src || fbclid) {
        const urlObj = new URL(BASE_CHECKOUT_URL);
        if (src) urlObj.searchParams.set("src", src);
        if (fbclid) urlObj.searchParams.set("fbclid", fbclid);
        setCheckoutUrl(urlObj.toString());
      }
    } catch (e) {
      console.error("[Demo] URL checkout:", e);
    }
  }, []);

  const resultado = useMemo(
    () => calcularPaca(Number(costoPaca) || 0, Number(prendas) || 0, Number(precioActual) || 0),
    [costoPaca, prendas, precioActual]
  );

  const tieneDatos = (Number(costoPaca) || 0) > 0 && (Number(prendas) || 0) > 0;
  const muestraComparador = tieneDatos && resultado.dejasIr !== null;

  // InitiateCheckout en el clic del CTA del demo (consistente con FinalCta / Etapa 0.5).
  const handleBeginCheckout = () => {
    try {
      if (typeof window === "undefined") return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "begin_checkout",
        value: 129,
        currency: "MXN",
        items: [{ item_id: "pacas_mx_demo", item_name: "Paca Rentable MX", price: 129 }],
      });
      if (typeof window.fbq === "function") {
        window.fbq("track", "InitiateCheckout", {
          value: 129,
          currency: "MXN",
          content_name: "Paca Rentable MX",
          content_ids: ["pacas_mx"],
          content_type: "product",
        });
      }
    } catch (e) {
      console.error("[Demo] analytics:", e);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-brand-green/20 bg-white px-4 py-3 text-[16px] text-brand-greenDark focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all duration-200 hover:border-brand-green/45";

  return (
    <section
      id="demo-calculadora"
      className="w-full bg-white py-14 md:py-20 px-5 md:px-8 font-sans"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-[12px] md:text-[13px] tracking-wide uppercase font-semibold text-brand-green bg-brand-mint rounded-full px-4 py-1.5 mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-brand-green animate-pulse" /> {demo.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-greenDark leading-tight mb-3">
            {demo.headline}
          </h2>
          <p className="text-[15px] md:text-[17px] text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {demo.subheadline}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Inputs */}
          <div className="bg-brand-mint/55 rounded-2xl p-6 md:p-8 border border-brand-green/10 shadow-md flex flex-col justify-between">
            <div>
              <label className="block text-[14px] font-bold text-brand-greenDark mb-2">
                {demo.labelCostoPaca}
              </label>
              <input
                type="number"
                inputMode="numeric"
                className={inputClass + " mb-5"}
                placeholder={demo.costoPlaceholder}
                value={costoPaca}
                onChange={(e) => setCostoPaca(e.target.value)}
              />

              <label className="block text-[14px] font-bold text-brand-greenDark mb-2">
                {demo.labelPrendas}
              </label>
              <input
                type="number"
                inputMode="numeric"
                className={inputClass + " mb-5"}
                placeholder={demo.prendasPlaceholder}
                value={prendas}
                onChange={(e) => setPrendas(e.target.value)}
              />

              <label className="block text-[14px] font-bold text-brand-greenDark mb-2">
                {demo.labelPrecioActual}
              </label>
              <input
                type="number"
                inputMode="numeric"
                className={inputClass}
                placeholder={demo.precioActualPlaceholder}
                value={precioActual}
                onChange={(e) => setPrecioActual(e.target.value)}
              />
            </div>
          </div>

          {/* Resultado */}
          <div className="bg-gradient-to-br from-brand-greenDark to-brand-greenDeep rounded-2xl p-6 md:p-8 text-brand-cream shadow-xl border border-white/5 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full filter blur-2xl -mr-10 -mt-10"></div>

            <div>
              <p className="text-[12px] uppercase tracking-wider text-brand-cream/60 mb-4 font-semibold">
                {demo.resultadoTitulo}
              </p>

              <p className="text-[15px] text-brand-cream/85 mb-1">
                Con precios por categoría, tu paca te puede dejar:
              </p>
              <p className="text-5.5xl md:text-6xl font-black text-brand-orange mb-5 tracking-tight drop-shadow-[0_2px_8px_rgba(235,122,100,0.25)]">
                {tieneDatos ? formatoMXN(resultado.gananciaSistema) : "$—"}
              </p>

              <div className="space-y-3.5 text-[15px] text-brand-cream/90 border-t border-white/10 pt-4">
                <div className="flex justify-between gap-3">
                  <span className="text-brand-cream/80">Prenda de primera</span>
                  <span className="font-bold">{tieneDatos ? formatoMXN(resultado.precios.primera) : "—"}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-brand-cream/80">Prenda de segunda</span>
                  <span className="font-bold">{tieneDatos ? formatoMXN(resultado.precios.segunda) : "—"}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-brand-cream/80">Remate</span>
                  <span className="font-bold">{tieneDatos ? formatoMXN(resultado.precios.tercera) : "—"}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-brand-cream/80">Recuperas tu paca vendiendo</span>
                  <span className="font-bold bg-white/10 px-2 py-0.5 rounded text-[14px]">
                    {tieneDatos ? `${resultado.prendasEquilibrio} prendas` : "—"}
                  </span>
                </div>
              </div>
            </div>

            {muestraComparador && resultado.dejasIr > 0 ? (
              <div className="mt-5 text-[14px] bg-white/10 border border-white/10 rounded-xl px-4 py-3.5 leading-snug shadow-inner backdrop-blur-sm">
                Vendiendo todo a <b>{formatoMXN(Number(precioActual))}</b> parejo, tu ganancia sería{" "}
                <b>{formatoMXN(resultado.gananciaHoy)}</b>.
                <p className="mt-1 text-[13px] text-brand-cream/80">
                  Estás dejando ir <b className="text-brand-orange">~{formatoMXN(resultado.dejasIr)}</b> en ESTA paca.
                </p>
              </div>
            ) : (
              <div className="mt-5 text-[12px] text-brand-cream/60 leading-snug border-t border-white/5 pt-3">
                {demo.disclaimerAdelanto}
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href={checkoutUrl}
            onClick={handleBeginCheckout}
            className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:brightness-110 text-white font-bold text-[17px] md:text-[19px] px-10 py-5 rounded-xl shadow-xl transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer border-b-4 border-[#C0563F] hover:shadow-2xl"
          >
            {demo.ctaResultado} <ArrowRight className="w-5 h-5" />
          </a>
          <p className="text-[13px] text-gray-500 mt-3">{demo.reassurance}</p>
        </div>
      </div>
    </section>
  );
}
