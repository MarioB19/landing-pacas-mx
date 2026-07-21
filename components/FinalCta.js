"use client";

import { useState, useEffect } from "react";
import { copy } from "@/lib/copy";
import { ShieldCheck } from "lucide-react";

// Checkout propio (plataforma Inovaris + Stripe). Alta vía API 06-jul: prod_UprD79aKc3IPsx.
const BASE_CHECKOUT_URL = "https://plataforma.inovaris.online/checkout/pacas-mx";

export default function FinalCta() {
  const [checkoutUrl, setCheckoutUrl] = useState(BASE_CHECKOUT_URL);
  const { finalCta } = copy;

  // Prioridad URL > localStorage
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        let src = params.get("src");
        let fbclid = params.get("fbclid");

        if (!src) src = localStorage.getItem("hotmart_src");
        if (!fbclid) fbclid = localStorage.getItem("hotmart_fbclid");

        if (src || fbclid) {
          const urlObj = new URL(BASE_CHECKOUT_URL);
          if (src) urlObj.searchParams.set("src", src);
          if (fbclid) urlObj.searchParams.set("fbclid", fbclid);
          setCheckoutUrl(urlObj.toString());
        }
      }
    } catch (error) {
      console.error("Error construyendo URL:", error);
    }
  }, []);

  const handleBeginCheckout = (e) => {
    // Precio numérico para el valor del evento
    let priceNum = 0;
    if (finalCta.offerPrice) {
      const cleaned = String(finalCta.offerPrice).replace(/[^\d.,]/g, "").replace(",", ".");
      const parsed = parseFloat(cleaned);
      if (Number.isFinite(parsed)) priceNum = parsed;
    }

    // eventID compartido navegador<>CAPI: cuando exista CAPI server-side, el servidor
    // manda el MISMO event_id y Meta deduplica (no cuenta doble). Ya queda listo aquí.
    let eventID = "";
    try {
      eventID =
        typeof window !== "undefined" && window.crypto && window.crypto.randomUUID
          ? window.crypto.randomUUID()
          : "ic-" + Date.now() + "-" + Math.random().toString(36).slice(2);
    } catch (_) {
      eventID = "ic-" + Date.now() + "-" + Math.random().toString(36).slice(2);
    }

    // URL final: lleva el event_id al checkout para que la plataforma pueda deduplicar su evento CAPI
    let destination = checkoutUrl;
    try {
      const u = new URL(checkoutUrl);
      u.searchParams.set("event_id", eventID);
      destination = u.toString();
    } catch (_) {
      /* si falla el parseo, se navega a checkoutUrl tal cual */
    }

    const fireAnalytics = () => {
      try {
        if (typeof window === "undefined") return;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "begin_checkout",
          value: priceNum,
          currency: "MXN",
          event_id: eventID,
          items: [
            { item_id: "pacas_mx_cta", item_name: "Paca Rentable MX", price: priceNum },
          ],
        });

        // Meta Pixel: InitiateCheckout con eventID (compuerta Etapa 0.5)
        if (typeof window.fbq === "function") {
          window.fbq(
            "track",
            "InitiateCheckout",
            {
              value: priceNum,
              currency: "MXN",
              content_name: "Paca Rentable MX",
              content_ids: ["pacas_mx"],
              content_type: "product",
            },
            { eventID }
          );
        }
      } catch (err) {
        console.error("[FinalCTA] Error en analytics:", err);
      }
    };

    // Clic con modificador o botón central (abrir en pestaña nueva): dispara best-effort y
    // deja el comportamiento nativo del navegador; NO secuestra la navegación.
    const modified =
      e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1);
    if (modified) {
      fireAnalytics();
      return;
    }

    // Clic normal: frenar la navegación instantánea para que el beacon del pixel alcance
    // a salir, disparar el evento, y luego navegar (siempre, aunque algo falle).
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    fireAnalytics();

    let navigated = false;
    const go = () => {
      if (navigated) return;
      navigated = true;
      window.location.href = destination;
    };
    setTimeout(go, 300); // ~300ms: imperceptible y suficiente para que el evento se envíe
  };

  return (
    <section
      id="final-cta-section"
      className="w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-mint/60 via-[#EEF2F9] to-brand-mint/30 py-16 md:py-24 px-4 md:px-6 font-sans text-center flex flex-col items-center"
    >
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center">
        <div className="bg-[#DCE6F5] w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-sm hover:scale-105 transition-transform duration-300">
          <ShieldCheck className="w-10 h-10 text-brand-green" strokeWidth={2} />
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold text-brand-greenDark mb-4">
          {finalCta.headline}
        </h2>
        <p className="text-[16px] md:text-[18px] text-gray-600 mb-10 max-w-2xl">
          {finalCta.guaranteeText}
        </p>

        <div className="mb-10 flex flex-col items-center text-center font-black text-xl md:text-3xl tracking-tight leading-relaxed">
          {finalCta.bundleList.map((item, index) => (
            <span
              key={index}
              className={index === 0 ? "text-brand-orange mb-3 scale-105 inline-block text-2xl md:text-3.5xl" : "text-brand-greenDark"}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mb-6">
          <p className="text-gray-500 text-[16px] md:text-lg mb-2 font-medium">
            {finalCta.regularPriceLabel}{" "}
            <span className="line-through">{finalCta.regularPrice}</span>
          </p>
          <p className="text-6.5xl md:text-7.5xl font-black text-brand-green mb-3 tracking-tighter drop-shadow-[0_2px_10px_rgba(30,75,143,0.15)]">
            {finalCta.offerPrice}
          </p>
          <p className="text-[14px] md:text-[15px] font-medium text-gray-500">
            {finalCta.urgencyText}
          </p>
          {finalCta.usdNote && (
            <p className="text-[13px] md:text-[14px] text-gray-400 mt-1">
              {finalCta.usdNote}
            </p>
          )}
        </div>

        <div className="w-full max-w-[480px] mt-6 mb-12 relative group">
          <div className="absolute inset-0 bg-brand-greenDeep/5 rounded-2xl filter blur-2xl -z-10 group-hover:scale-105 transition-transform duration-500"></div>
          <img
            src="/flat-lay.webp"
            alt={finalCta.imageAlt}
            className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl hover:scale-[1.01] transition-transform duration-500 border border-brand-green/5"
          />
        </div>

        <a
          href={checkoutUrl}
          onClick={handleBeginCheckout}
          className="inline-block bg-brand-orange hover:brightness-110 hover:shadow-2xl text-white font-bold py-6 md:py-8 px-6 md:px-12 rounded-xl shadow-xl text-[18px] md:text-[22px] w-full md:w-auto mx-auto h-auto whitespace-normal leading-snug border-b-4 border-[#C0563F] transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
        >
          {finalCta.button}
        </a>
      </div>
    </section>
  );
}
