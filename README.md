# Landing — Paca Rentable (es / MX)

Landing page de venta para el sistema digital **"Paca Rentable / Calculadora de Paca"** ($129 MXN).
Arquitectura Inovaris estándar (Next.js App Router, JS, Tailwind, copy en `lib/copy.js`).

## 🔘 Regla Crítica de CTAs y Tracking (Meta Pixel)

> [!IMPORTANT]
> **UN SOLO CTA abre el checkout y dispara `InitiateCheckout` (IC): el de la oferta completa.**
>
> Todos los demás botones de la landing (Hero, Carrusel, DemoCalculadora, Closing, StickyMobileCta) deben hacer **scroll suave** hacia la sección de la oferta completa (`#final-cta-section`), y **NO** enlazar directamente al checkout ni disparar eventos de pixel de tipo `InitiateCheckout` o `begin_checkout`.

### ¿Por qué?
1. **Señal limpia del Pixel:** Si múltiples botones disparan `InitiateCheckout`, Meta optimiza la pauta hacia usuarios que solo hacen clic por curiosidad en secciones tempranas sin ver la oferta (precio, bundle, garantía). Al limitar el evento al CTA de la oferta completa, aseguramos que cada `InitiateCheckout` sea de un usuario con intención de compra real, mejorando el costo por adquisición (CPA) y la entrega.
2. **Coherencia del embudo:** El usuario llega al checkout propio habiendo visto la propuesta de valor y la oferta completa en lugar de saltarse la información clave.

### Implementación Técnica
- **Checkout CTA (`components/FinalCta.js`):**
  - ID de la sección: `id="final-cta-section"`.
  - Enlace al checkout: `href={checkoutUrl}`.
  - Evento de analíticas: `onClick={handleBeginCheckout}` (registra `InitiateCheckout` en Meta Pixel y `begin_checkout` en GTM/DataLayer).
- **CTAs Secundarios (Hero, DemoCalculadora, StickyMobileCta, CarouselSection, Closing):**
  - Enlace: `href="#final-cta-section"`.
  - Acción: `onClick={scrollToOffer}` (hace `e.preventDefault()` y `scrollIntoView({ behavior: "smooth" })`). No cargan scripts de analíticas ni abren URLs externas.

---

## ⚙️ Configuración Actual

1. **Meta Pixel (`components/FacebookPixel.js`):**
   - Pixel ID: `2917280508633784` (Pixel "Postres MX" reusado por límite de pixeles en la cuenta publicitaria y para aprovechar audiencias previas).
   - Parche deduplicador de `PageView` instalado para evitar dobles registros.
2. **Checkout URL (`components/FinalCta.js`):**
   - URL base: `https://plataforma.inovaris.online/checkout/pacas-mx`.
   - Lee parámetros `src` y `fbclid` del query string o `localStorage` para preservar la atribución de venta.
3. **Deploy:**
   - Repositorio GitHub: `landing-pacas-es` → Netlify → CNAME `pacas.inovaris.online`.
