// lib/copy.js
// TODO el texto visible de la landing vive aquí. Cero texto hardcodeado en componentes.
// Fuente: Copy Landing — Pacas MX — 2026-07-18 (actualización v1.1 del 2026-07-19:
// tool con Evaluador pre-compra, Modo Seguimiento, Kit de venta y Simulador de escenarios).
// ✓ Calculadora v1.1 verificada live en app-pacas.inovaris.online el 2026-07-19 (evaluador, seguimiento, kit, escenarios) — OK para deploy.
export const copy = {
  hero: {
    banner: "Sistema digital · Inovaris · Acceso inmediato",
    headline: {
      line1: "Deja de comprar",
      accent: "pacas a ciegas",
    },
    subheadline:
      "Mete el costo de tu paca y en 2 minutos la Calculadora de Paca te dice a cuánto vender cada prenda y cuántas necesitas para recuperar tu inversión. Y no se queda ahí: evalúa si una paca conviene ANTES de pagarla, te genera tu lista de precios lista para imprimir y lleva la cuenta de tus ventas hasta que tu paca se paga sola.",
    cta: "Quiero mi calculadora",
    priceNote: "Pago único de $129 MXN · acceso inmediato por correo",
    socialProof: "Evaluador de pacas · calculadora de precios · seguimiento de ventas · guía + 20 scripts",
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
      "Adelanto con supuestos típicos (20% primera, 60% segunda, 20% tercera y 5% de merma). La calculadora completa usa TU clasificación real, evalúa pacas antes de comprarlas, genera tu lista de precios y registra tus ventas hasta recuperar tu inversión.",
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
        title: "Compra con semáforo, no con corazonadas",
        text: "Mete la oferta del proveedor y el Evaluador te dice si conviene: 🟢 los números salen, 🟡 negocia el precio o 🔴 no te conviene — y cuánto es lo máximo que deberías pagar.",
      },
      {
        title: "Ve tu ganancia antes de venderla",
        text: "Metes 6 datos de tu paca y la calculadora te da el precio justo de cada categoría de prenda: primera, segunda y remate. Se acabó el precio a ojo.",
      },
      {
        title: "Mira cómo se recupera tu paca, venta por venta",
        text: "Registra cada venta en 3 toques y tu barra de recuperación te dice cuántas prendas faltan para “la paca ya se pagó”. A partir de ahí, todo es ganancia pura.",
      },
    ],
  },

  features: {
    eyebrow: "Qué incluye",
    headline: "Un sistema de negocio, no promesas de proveedor",
    items: [
      "Calculadora de Paca: costo, prendas y tu meta → precios por categoría, punto de equilibrio y ganancia proyectada.",
      "Evaluador pre-compra: semáforo 🟢🟡🔴 + precio máximo a pagar; compara hasta 3 ofertas de proveedores lado a lado.",
      "Modo Seguimiento: registra tus ventas reales y ve tu barra de recuperación llenarse hasta que la paca se paga.",
      "Kit de venta con TUS precios: lista imprimible para tu puesto, etiquetas recortables y mensajes listos para WhatsApp y Marketplace.",
      "Simulador de escenarios: pesimista, realista y optimista — y ajusta precios viendo en vivo cómo cambia tu ganancia.",
      "Guía «El Sistema de la Paca Rentable» (5 módulos) + 20 scripts de venta: regateo, apartados, no-shows y envíos.",
      "Acceso de por vida desde el navegador de tu celular, sin descargar nada.",
    ],
    imageAlt: "Calculadora de Paca abierta en el celular mostrando precios por categoría",
  },

  carouselSection: {
    eyebrow: "Por dentro",
    headline: "Así se ve tu sistema",
    subheadline:
      "Metes los números de tu paca una vez y la calculadora hace el resto: precios por categoría, tu punto de equilibrio, tu kit de venta imprimible y el seguimiento de cada venta hasta recuperar tu inversión. La guía y los scripts te acompañan en PDF.",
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
        text: "Evalúa pacas antes de comprarlas, calcula tus precios por categoría, genera tu kit de venta (lista de precios, etiquetas y mensajes) y registra tus ventas hasta recuperar tu inversión — por cada paca, para siempre.",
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
      "Calculadora + Evaluador + Seguimiento (de por vida)",
      "Kit de venta: lista de precios, etiquetas y mensajes",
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
        a: "Sí — el sistema empieza ANTES de comprar: el Evaluador te dice con semáforo si esa paca conviene y cuánto pagar como máximo, la guía te enseña a verificar proveedores, y arrancas con una compra segura.",
      },
      {
        q: "¿La calculadora solo saca precios?",
        a: "No. Evalúa pacas antes de comprarlas (semáforo y precio máximo a pagar), calcula tus precios por categoría, te genera lista de precios imprimible, etiquetas y mensajes de venta con tus precios ya puestos, y registra tus ventas hasta que recuperas tu inversión.",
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
      "Sistema digital para revendedoras de ropa de paca: evalúa pacas antes de comprarlas, calcula precios por categoría, genera tu kit de venta y registra tus ventas hasta recuperar tu inversión. Con guía de 5 módulos + 20 scripts. $129 MXN, pago único.",
  },
};
