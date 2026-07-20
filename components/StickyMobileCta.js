"use client";

import { useState, useEffect } from "react";

// CTA fija en móvil. Mismo checkout y tracking que FinalCta/Closing.
const BASE_CHECKOUT_URL = "https://plataforma.inovaris.online/checkout/pacas-mx";

export default function StickyMobileCta() {
  const [checkoutUrl, setCheckoutUrl] = useState(BASE_CHECKOUT_URL);
  const [visible, setVisible] = useState(false);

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
      console.error("[StickyCTA] URL checkout:", e);
    }
    // Aparece tras un poco de scroll (no tapa el hero de entrada).
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBeginCheckout = () => {
    try {
      if (typeof window === "undefined") return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "begin_checkout",
        value: 129,
        currency: "MXN",
        items: [{ item_id: "pacas_mx_sticky", item_name: "Paca Rentable MX", price: 129 }],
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
      console.error("[StickyCTA] analytics:", e);
    }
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
          href={checkoutUrl}
          onClick={handleBeginCheckout}
          className="flex-1 text-center bg-brand-orange hover:brightness-110 text-white font-bold text-[16px] px-4 py-3.5 rounded-xl shadow-lg border-b-4 border-[#C0563F] transition cursor-pointer"
        >
          Quiero mis precios
        </a>
      </div>
    </div>
  );
}
