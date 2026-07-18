// lib/copy.js
// TODO el texto visible de la landing vive aquí. Cero texto hardcodeado en componentes.
// Fuente: Copy Landing — Pacas MX — 2026-07-18.
export const copy = {
  hero: {
    banner: "Sistema digital · Inovaris · Acceso inmediato",
    headline: {
      line1: "Deja de comprar",
      accent: "pacas a ciegas",
    },
    subheadline:
      "Mete el costo de tu paca y en 2 minutos la Calculadora de Paca te dice a cuánto vender cada prenda, cuántas necesitas vender para recuperar tu inversión y cuánta ganancia te puede dejar. Incluye el sistema completo para comprar, clasificar y vender.",
    cta: "Quiero mi calculadora",
    priceNote: "Pago único de $129 MXN · acceso inmediato por correo",
    socialProof: "Calculadora de paca · guía de 5 módulos · 20 scripts de venta listos",
    timerHeading: "El precio de lanzamiento termina en:",
    timerLabels: { days: "días", hours: "horas", minutes: "min", seconds: "seg" },
    imageAlt:
      "Calculadora de Paca mostrada en un celular con precios por categoría, junto a una paca de ropa abierta",
  },

  // Demo público: adelanto REAL del motor de la calculadora (comparador hoy vs sistema).
  demo: {
    eyebrow: "Pruébala gratis — sin registrarte",
    headline: "¿Cuánto dejas ir con cada paca?",
    subheadline:
      "Pon lo que te costó tu última paca, cuántas prendas trajo y a cuánto las vendes hoy. Te muestro un adelanto real de la calculadora: tu ganancia con precio parejo vs con precios por categoría. La versión completa arma tu plan entero.",
    labelCostoPaca: "¿Cuánto te costó tu paca (con flete)?",
    costoPlaceholder: "Ej. 3500",
    labelPrendas: "¿Cuántas prendas trajo (aprox.)?",
    prendasPlaceholder: "Ej. 150",
    labelPrecioActual: "¿A cuánto vendes hoy la prenda en promedio?",
    precioActualPlaceholder: "Opcional — para ver cuánto dejas ir",
    resultadoTitulo: "Tu adelanto",
    ctaResultado: "Quiero el sistema completo — $129",
    reassurance: "Pago único · acceso inmediato · garantía de 7 días",
    disclaimerAdelanto:
      "Adelanto con supuestos típicos (20% primera, 60% segunda, 20% tercera y 5% de merma). La calculadora completa usa TU clasificación real y te da precios por categoría, punto de equilibrio y plan de venta.",
  },

  story: {
    eyebrow: "El problema real",
    headline: "“Se vendió casi toda la paca… ¿y la ganancia?”",
    paragraphs: [
      "Proveedores de pacas hay cientos, y todos prometen lo mismo: “recuperas tu inversión”, “hasta 500% de ganancia”. Lo que nadie te enseña es el negocio: a cuánto vender CADA prenda, cuántas necesitas vender para recuperar lo que pagaste, y cuándo rematar sin regalar tu trabajo.",
      "Por eso tantas revendedoras venden todo al mismo precio “para que salga” — y al final, entre el flete, las prendas que no salieron y las semanas de trabajo, el dinero se les deshace sin saber en qué momento.",
      "No es que la paca sea mala. Es que nadie calculó los precios con TUS números: lo que pagaste, lo que trajo y la ganancia que TÚ quieres.",
    ],
    closingLine: "Eso es exactamente lo que resuelve este sistema.",
  },

  benefits: {
    eyebrow: "Por qué te va a servir",
    headline: "Lo que cambia cuando lo tienes en tu celular",
    items: [
      {
        title: "Ve tu ganancia antes de venderla",
        text: "Metes 6 datos de tu paca y la calculadora te da el precio justo de cada categoría de prenda: primera, segunda y remate. Se acabó el precio a ojo.",
      },
      {
        title: "Recupera tu inversión más rápido",
        text: "Te dice exactamente cuántas prendas te separan de “la paca ya se pagó”. A partir de ahí, todo lo que vendas es ganancia pura.",
      },
      {
        title: "Compra sin miedo a la estafa",
        text: "El sistema te enseña qué revisar de un proveedor ANTES de pagarle, y a simular si esa paca conviene antes de comprarla.",
      },
    ],
  },

  features: {
    eyebrow: "Qué incluye",
    headline: "Un sistema de negocio, no promesas de proveedor",
    items: [
      "Calculadora de Paca: costo, prendas y tu meta → precios por categoría, punto de equilibrio y ganancia proyectada.",
      "Comparador «hoy vs sistema»: ve cuánto dinero dejas ir por vender todo al mismo precio.",
      "Guía «El Sistema de la Paca Rentable»: 5 módulos — elegir proveedor y paca, clasificar, precios, vender y rematar.",
      "20 scripts de venta listos: regateo, apartados, no-shows, envíos y recompra. Copiar, pegar, enviar.",
      "Simulador de compra: evalúa una paca ANTES de pagarla y detecta las que no convienen.",
      "Acceso de por vida desde el navegador de tu celular, sin descargar nada.",
    ],
    imageAlt: "Calculadora de Paca abierta en el celular mostrando precios por categoría",
  },

  carouselSection: {
    eyebrow: "Por dentro",
    headline: "Así se ve tu sistema",
    subheadline:
      "Metes los números de tu paca una vez y la calculadora hace el resto: precios por categoría listos para etiquetar, tu punto de equilibrio y tu ganancia proyectada. La guía y los scripts te acompañan en PDF.",
    images: ["/carousel/img-1.webp", "/carousel/img-2.webp", "/carousel/img-3.webp"],
    imageAlts: [
      "Paso 1 de la calculadora: datos de la paca y clasificación de prendas",
      "Resultados de la calculadora: precios por categoría y punto de equilibrio",
      "La guía del sistema y los scripts de venta en el celular",
    ],
    button: "Quiero mi calculadora",
  },

  bonuses: {
    badge: "Incluido hoy con tu sistema",
    headline: "Todo lo que te llevas por $129",
    items: [
      {
        title: "Calculadora de Paca (acceso de por vida)",
        text: "Tus precios por categoría, tu punto de equilibrio y tu ganancia proyectada — por cada paca que compres, para siempre.",
      },
      {
        title: "Guía «El Sistema de la Paca Rentable»",
        text: "5 módulos: elegir proveedor sin que te estafen, clasificar tu paca, poner precios con números, vender en Marketplace y WhatsApp, y rematar a tiempo.",
      },
      {
        title: "20 scripts de venta listos",
        text: "Las respuestas exactas para el regateo, los apartados, los que te dejan plantada y los envíos. Copiar, pegar, vender.",
      },
    ],
    footnote: "Valor real del paquete: $597 MXN. Hoy: $129, pago único.",
  },

  // SIN testimonios inventados (regla del proyecto). La sección Testimonials no se renderiza
  // (removida de app/page.js) hasta tener reseñas reales con permiso.
  testimonials: {
    headline: "Lo que dicen quienes ya usan la calculadora",
    ratingLabel: "",
    items: [],
    note: "",
  },

  finalCta: {
    headline: "Pruébalo sin riesgo durante 7 días",
    guaranteeText:
      "Tu compra está protegida por una garantía de satisfacción de 7 días. Úsala con tu paca actual: si el sistema no es para ti, escribes y te devolvemos tu dinero. Sin complicaciones.",
    bundleList: [
      "Calculadora de Paca (de por vida)",
      "Guía del sistema: 5 módulos",
      "20 scripts de venta listos",
      "Acceso inmediato a tu correo",
    ],
    regularPriceLabel: "Precio regular:",
    regularPrice: "$299 MXN",
    offerPrice: "$129 MXN",
    urgencyText: "Precio de lanzamiento · pago único, sin suscripciones",
    usdNote: "",
    button: "Quiero mi acceso ahora",
    imageAlt: "Paca de ropa clasificada en montones con etiquetas de precio y un celular con la calculadora",
  },

  faq: {
    headline: "Preguntas frecuentes",
    items: [
      {
        q: "¿Cómo lo recibo?",
        a: "Al instante: tras tu compra llega a tu correo el acceso a la calculadora (se abre en el navegador de tu celular, con tu código personal) y la guía con los scripts en PDF.",
      },
      {
        q: "¿Necesito instalar alguna app?",
        a: "No. La calculadora funciona en el navegador de cualquier celular o computadora y guarda tus datos en tu propio teléfono. La guía es un PDF normal.",
      },
      {
        q: "¿Sirve si apenas voy a comprar mi primera paca?",
        a: "Sí — el sistema empieza ANTES de comprar: te ayuda a verificar proveedores, simular si esa paca conviene y arrancar con una compra segura. La guía trae el paso a paso completo para tu primer mes.",
      },
      {
        q: "¿Sirve si ya llevo tiempo revendiendo?",
        a: "Sí. Si hoy pones precios a ojo o vendes todo al mismo precio, la calculadora te muestra en 2 minutos cuánto estás dejando ir por paca — y cómo corregirlo con precios por categoría.",
      },
      {
        q: "¿Cuánto puedo ganar?",
        a: "Depende de tu paca, tu zona y tu constancia; por eso no prometemos cifras. Lo que sí hace el sistema es decirte exactamente a cuánto vender cada prenda y cuántas necesitas para recuperar tu inversión.",
      },
      {
        q: "¿Tiene mensualidad?",
        a: "No. Un solo pago de $129 MXN y el acceso es tuyo para siempre, con todas las mejoras que se le agreguen a la calculadora.",
      },
    ],
  },

  closing: {
    eyebrow: "Empieza hoy",
    headline: "Tu próxima paca puede ser la primera con cuentas claras",
    text: "La calculadora con tus números, la guía de 5 módulos y los 20 scripts, en tu celular en los próximos minutos. Deja de vender a ciegas por $129 MXN.",
    button: "Quiero mi acceso — $129 MXN",
    reassurance: "Acceso inmediato · garantía de 7 días · pago seguro",
  },

  footer: {
    brand: "Inovaris",
    tagline: "Paca Rentable — Calculadora de Paca",
    disclaimer:
      "Este material tiene fines informativos y educativos. Los ejemplos de precios y ganancias son ilustrativos; los resultados dependen de cada persona, su paca, su dedicación y su mercado local. No garantizamos ingresos ni resultados específicos.",
    rights: "Todos los derechos reservados.",
  },

  metadata: {
    title: "Calculadora de Paca | Sabe a cuánto vender cada prenda",
    description:
      "Sistema digital para revendedoras de ropa de paca: calculadora con tus números (precios por categoría, punto de equilibrio y ganancia) + guía de 5 módulos + 20 scripts de venta. Deja de vender a ciegas. $129 MXN, pago único.",
  },
};
