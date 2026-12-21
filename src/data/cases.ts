import type { Locale } from "@/lib/locale";
import type { ToolId } from "@/data/tools";

/** Countries the studio has delivered work in. */
export type Country = "CO" | "US" | "MX";

/**
 * Case studies. Every statement here was supplied by the team; nothing is
 * inferred. A null field is rendered as a visible "[dato pendiente]" marker
 * until the missing fact is confirmed.
 */
export type CaseCopy = {
  topic: string;
  client: string;
  /** One line that says who the client is. */
  about: string;
  sector: string;
  problem: string | null;
  solution: string | null;
  why: string | null;
  /** Short version of the result, for the clients section. Always a fragment
   * of the copy above, never a new claim. */
  headline?: string;
};

export type CaseImage = {
  src: string;
  /** The capture already has a device drawn around it: do not add another. */
  framed?: boolean;
  /** A short silent loop of the product in use; the capture is its poster. */
  video?: string;
  /** Which device to draw around it; inferred from the shape when left out. */
  device?: "phone" | "ipad" | "watch" | "laptop" | "window";
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

/** A public site for the case. Rendered as "Visitar el sitio" when there is
 * only one, or by its own label when a case links to more than one site. */
export type CaseLink = { label: string; href: string };

/** Photos of the team on site, with the story of what that visit was for. */
export type CaseFieldwork = {
  title: Record<Locale, string>;
  body: Record<Locale, string>;
  images: CaseImage[];
};

/**
 * How the thing actually works, step by step. Written from the code, never
 * from memory: it is what makes a case read as engineering and not as a
 * brochure.
 */
export type CaseHowItWorks = {
  title: Record<Locale, string>;
  intro: Record<Locale, string>;
  steps: { title: Record<Locale, string>; body: Record<Locale, string> }[];
  /** One line under the steps, for what the reader should take away. */
  note?: Record<Locale, string>;
};

export type CaseMetric = {
  value: string;
  label: Record<Locale, string>;
};
/** Where the figures of a case were read, shown once under the strip. */
export type CaseMetricsSource = Record<Locale, string>;

/** A store badge shown next to the case's links (App Store, Google Play). */
export type CaseBadge = {
  src: string;
  width: number;
  height: number;
  href: string;
  alt: Record<Locale, string>;
};

/** Official evidence for a case, linking to its source document. */
export type CaseCertification = {
  label: Record<Locale, string>;
  items: {
    title: Record<Locale, string>;
    date: Record<Locale, string>;
    href: string;
  }[];
};

export type CaseStudy = {
  slug: string;
  country: Country;
  /** Public sites for this case. Empty when there is nothing to link to. */
  links: CaseLink[];
  badges?: CaseBadge[];
  certification?: CaseCertification;
  /** Null when the tool list has not been confirmed. */
  /** Empty means the section is left out on purpose; null means the team still owes the list. */
  tools: ToolId[] | null;
  /** Figures measured on the live product or verifiable in the code, with where they come from. */
  metrics?: CaseMetric[];
  metricsSource?: CaseMetricsSource;
  fieldwork?: CaseFieldwork;
  howItWorks?: CaseHowItWorks;
  /** First image is the cover. An empty list shows a pending placeholder. */
  images: CaseImage[];
  /** Thumbnail for the work grid when the case has no photos of its own. */
  cardImage?: CaseImage;
  /** What is still missing for the images, shown in the placeholder. */
  imagesPending?: Record<Locale, string>;
  copy: Record<Locale, CaseCopy>;
};

export const CASES: CaseStudy[] = [
  {
    slug: "imagiq",
    country: "CO",
    links: [{ label: "Imagiq", href: "https://www.imagiq.com/" }],
    metrics: [
      { value: "37", label: { ES: "tiendas en 13 ciudades trabajando como un solo inventario", EN: "stores in 13 cities working as a single inventory" } },
      { value: "587", label: { ES: "referencias en el catálogo", EN: "products in the catalog" } },
      { value: "341.139", label: { ES: "correos enviados desde el panel de campañas", EN: "emails sent from the campaigns panel" } },
      { value: "4", label: { ES: "canales de campaña: correo, WhatsApp, SMS y mensajes en el sitio", EN: "campaign channels: email, WhatsApp, SMS and on site messages" } },
    ],
    metricsSource: { ES: "Leído en la tienda y el panel de administración en producción, septiembre de 2026.", EN: "Read from the live store and admin panel, September 2026." },
    tools: ["gcp", "aws", "nextjs", "nestjs", "posthog", "distanceMatrix", "redis", "postgresql"],
    howItWorks: {
      title: {
        ES: "Cómo se decide desde qué tienda sale tu pedido",
        EN: "How the store your order ships from is decided",
      },
      intro: {
        ES: "Entre el clic en comprar y el correo con la guía pasan unos segundos. Esto es lo que ocurre en ellos.",
        EN: "A few seconds pass between the buy click and the email with the tracking number. This is what happens in them.",
      },
      steps: [
        {
          title: { ES: "Se expande cada referencia", EN: "Each reference is expanded" },
          body: {
            ES: "Un mismo teléfono vive en el ERP con varios códigos según el lote. El pedido se traduce primero a todos los códigos equivalentes, para que una tienda no quede descartada por tener el mismo producto con otro número.",
            EN: "The same phone lives in the ERP under several codes depending on the batch. The order is first translated into every equivalent code, so a store is never ruled out for holding the same product under a different number.",
          },
        },
        {
          title: { ES: "Se pregunta el inventario en vivo", EN: "Live inventory is asked for" },
          body: {
            ES: "Una sola consulta al inventario de las 37 tiendas, sin caché. Solo siguen las tiendas que cubren el pedido completo, línea por línea y en la cantidad pedida.",
            EN: "A single query against the inventory of all 37 stores, no cache. Only the stores that cover the whole order, line by line and in the quantity ordered, go on.",
          },
        },
        {
          title: { ES: "Se mide la distancia real, no la del mapa", EN: "The real distance is measured, not the one on the map" },
          body: {
            ES: "De las tiendas que quedan se mide la distancia de conducción hasta la dirección del cliente, no la línea recta. Cada par tienda-dirección se guarda: una distancia física no cambia, así que la segunda vez la respuesta ya está.",
            EN: "For the stores that are left, the driving distance to the customer's address is measured, not the straight line. Every store-address pair is kept: a physical distance does not change, so the second time the answer is already there.",
          },
        },
        {
          title: { ES: "Gana la más cercana", EN: "The nearest one wins" },
          body: {
            ES: "El pedido se asigna a la tienda con menos kilómetros por recorrer. Algunas categorías salen siempre del centro de distribución, y esa regla se aplica antes de medir nada.",
            EN: "The order goes to the store with the fewest kilometres to cover. Some categories always ship from the distribution centre, and that rule is applied before anything is measured.",
          },
        },
        {
          title: { ES: "Si nadie lo tiene todo, se reparte", EN: "If nobody has it all, it is split" },
          body: {
            ES: "Cuando ninguna tienda cubre el carrito completo, el pedido se reparte entre la menor cantidad de tiendas posible, empezando por el producto más escaso. El cliente recibe varias guías en lugar de un pedido cancelado.",
            EN: "When no store covers the whole cart, the order is split across as few stores as possible, starting with the scarcest product. The customer gets several tracking numbers instead of a cancelled order.",
          },
        },
        {
          title: { ES: "Se vuelve a mirar antes de despachar", EN: "It is checked again before dispatch" },
          body: {
            ES: "Justo antes de generar la guía se vuelve a leer el inventario de la tienda elegida. Si la unidad ya se vendió en el mostrador, el pedido se detiene en vez de salir con un dato viejo.",
            EN: "Right before the label is created the chosen store's inventory is read again. If the unit has already been sold over the counter, the order stops instead of shipping on stale data.",
          },
        },
        {
          title: { ES: "Guía, rótulo y recogida", EN: "Label, sticker and pickup" },
          body: {
            ES: "Con la tienda ya definida se genera la guía y el rótulo con la transportadora y se agenda la recogida en esa tienda, todo en la misma operación que confirma el pago.",
            EN: "With the store settled, the carrier's tracking number and label are generated and the pickup at that store is scheduled, all in the same operation that confirms the payment.",
          },
        },
      ],
      note: {
        ES: "El mismo cálculo decide si el cliente puede recoger en tienda: se le ofrece cuando hay una tienda con todo en su ciudad o a menos de quince kilómetros.",
        EN: "The same calculation decides whether the customer can pick up in store: it is offered when there is a store with everything in their city or within fifteen kilometres.",
      },
    },
    images: [
      {
        src: "/projects/imagiq/panel.webp",
        video: "/projects/video/imagiq-desktop.mp4",
        width: 1512,
        height: 806,
        alt: {
          ES: "El panel de Imagiq: ventas, órdenes, zonas de cobertura, campañas por canal y banners de la tienda",
          EN: "Imagiq's panel: sales, orders, coverage zones, campaigns by channel and store banners",
        },
      },
      {
        src: "/projects/mobile/imagiq.webp",
        video: "/projects/video/imagiq-mobile.mp4",
        width: 604,
        height: 1314,
        alt: { ES: "La tienda de Imagiq en un iPhone", EN: "The Imagiq store on an iPhone" },
      },
      {
        src: "/projects/samsung/home-desktop.webp",
        width: 2000,
        height: 1250,
        alt: {
          ES: "Página de inicio de la tienda Samsung de Imagiq en escritorio",
          EN: "Home page of Imagiq's Samsung store on desktop",
        },
      },
      {
        src: "/projects/imagiq/tour/operacion/ordenes.jpg",
        width: 1512,
        height: 806,
        alt: {
          ES: "Panel interno de órdenes con el estado de cada envío",
          EN: "Internal orders dashboard with the status of each shipment",
        },
      },
      {
        src: "/projects/samsung/pdp-desktop.webp",
        width: 2000,
        height: 1250,
        alt: {
          ES: "Página de producto de la tienda Samsung de Imagiq",
          EN: "Product page of Imagiq's Samsung store",
        },
      },
    ],
    copy: {
      ES: {
        topic: "Operación nacional",
        client: "Imagiq",
        about: "Distribuidor oficial de Samsung en Colombia.",
        sector: "Comercio minorista",
        problem:
          "Más de 30 puntos de venta con inventario disperso; lo que se agotaba en una ciudad sobraba en otra.",
        solution:
          "Un algoritmo que cruza el stock de cada tienda con la distancia real al cliente, elige la tienda óptima y genera la guía de envío.",
        why: "Toda la red trabaja como un solo inventario, con entregas en máximo 24 horas.",
        headline: "Toda la red trabaja como un solo inventario.",
      },
      EN: {
        topic: "National operations",
        client: "Imagiq",
        about: "Official Samsung distributor in Colombia.",
        sector: "Retail",
        problem:
          "More than 30 points of sale with scattered inventory; what sold out in one city sat unsold in another.",
        solution:
          "An algorithm that matches each store's stock against the real distance to the customer, picks the best store and generates the shipping label.",
        why: "The whole network works as a single inventory, with deliveries in 24 hours at most.",
        headline: "The whole network works as a single inventory.",
      },
    },
  },
  {
    slug: "claro",
    country: "CO",
    links: [{ label: "Claro", href: "https://www.claro.com.co/" }],
    tools: [],
    images: [
      {
        src: "/projects/claro/home.webp",
        width: 2000,
        height: 1250,
        alt: { ES: "Sitio de Claro Colombia", EN: "Claro Colombia website" },
      },
    ],
    copy: {
      ES: {
        topic: "Telemetría",
        client: "Claro",
        about: "Super app Mi Claro.",
        sector: "Telecomunicaciones",
        problem: "Entender cómo usan la app sus clientes para decidir qué mejorar.",
        solution:
          "Consultoría y telemetría: plan de eventos, embudos y tableros para análisis de datos.",
        headline: "Plan de eventos, embudos y tableros para decidir con datos.",
        why:
          "Un plan de eventos único para toda la app, embudos por cada flujo y tableros listos para que el equipo priorice con datos en vez de intuiciones.",
      },
      EN: {
        topic: "Telemetry",
        client: "Claro",
        about: "Mi Claro super app.",
        sector: "Telecommunications",
        problem: "Understanding how customers use the app in order to decide what to improve.",
        solution:
          "Consulting and telemetry: an event plan, funnels and dashboards for data analysis.",
        headline: "An event plan, funnels and dashboards to decide with data.",
        why:
          "A single event plan for the whole app, funnels for every flow and dashboards ready for the team to prioritize with data instead of hunches.",
      },
    },
  },
  {
    slug: "futtem",
    country: "CO",
    links: [{ label: "FUTTEM", href: "https://www.futtem.com/" }],
    metrics: [
      { value: "3", label: { ES: "ambientes aislados: pruebas, QA y producción", EN: "isolated environments: testing, QA and production" } },
      { value: "3", label: { ES: "plataformas: iOS, Android y Apple Watch", EN: "platforms: iOS, Android and Apple Watch" } },
      { value: "1.2.2", label: { ES: "versión publicada en las tiendas", EN: "version published on the stores" } },
    ],
    metricsSource: { ES: "Verificable en el código y en las tiendas de aplicaciones, septiembre de 2026.", EN: "Verifiable in the code and on the app stores, September 2026." },
    badges: [
      {
        src: "/badges/appstore.png",
        width: 810,
        height: 240,
        href: "https://apps.apple.com/app/id6739542468",
        alt: { ES: "Descargar FUTTEM en el App Store", EN: "Download FUTTEM on the App Store" },
      },
      {
        src: "/badges/googleplay.png",
        width: 620,
        height: 186,
        href: "https://play.google.com/store/apps/details?id=com.futtem.app",
        alt: { ES: "Disponible en Google Play", EN: "Get it on Google Play" },
      },
    ],
    tools: ["aws", "nestjs", "flutter", "postgresql", "socketio", "firebase", "opentelemetry", "posthog"],
    images: [
      {
        src: "/projects/futtem/admin.webp",
        video: "/projects/video/futtem-admin.mp4",
        width: 1512,
        height: 806,
        alt: {
          ES: "El panel de administración de FUTTEM: partidos, clubes, cohortes y uso de la aplicación",
          EN: "FUTTEM's admin panel: matches, clubs, cohorts and app usage",
        },
      },
      {
        src: "/projects/futtem/tour/inicio.jpg",
        video: "/projects/video/futtem-app.mp4",
        width: 604,
        height: 1314,
        alt: {
          ES: "App de FUTTEM en Android y iPhone, en el ambiente de pruebas",
          EN: "FUTTEM app on Android and iPhone, in the staging environment",
        },
      },
      {
        src: "/projects/futtem/watch/notificaciones.webp",
        device: "watch",
        width: 422,
        height: 514,
        alt: {
          ES: "Convocatorias de FUTTEM en el Apple Watch",
          EN: "FUTTEM call ups on the Apple Watch",
        },
      },
      {
        src: "/projects/futtem/tour/club.jpg",
        width: 603,
        height: 1311,
        alt: { ES: "Pantalla de un club con su plantilla y sus próximas partidas", EN: "A club screen with its squad and upcoming matches" },
      },
      {
        src: "/projects/futtem/tour/partida.jpg",
        width: 603,
        height: 1311,
        alt: { ES: "Detalle de una partida: cancha, hora, cupos y costo", EN: "A match in detail: pitch, time, spots and cost" },
      },
      {
        src: "/projects/futtem/tour/jugadores.jpg",
        width: 603,
        height: 1311,
        alt: { ES: "Los convocados repartidos en dos equipos, con la lista de espera", EN: "The players called up split into two teams, with the waiting list" },
      },
      {
        src: "/projects/futtem/tour/entreno.jpg",
        width: 603,
        height: 1311,
        alt: { ES: "Videos de entrenamiento, físico y promocionales", EN: "Training, fitness and promotional videos" },
      },
      {
        src: "/projects/futtem/tour/crear-partida.jpg",
        width: 603,
        height: 1311,
        alt: { ES: "Formulario para convocar una partida nueva", EN: "The form to call a new match" },
      },
    ],
    copy: {
      ES: {
        topic: "Confiabilidad",
        client: "FUTTEM",
        about: "Aplicación móvil en producción, Colombia.",
        sector: "Deporte",
        problem: "Una app en producción con usuarios reales que no podía detenerse con cada cambio.",
        solution: "Tres ambientes separados, despliegues controlados y trazas de extremo a extremo.",
        why:
          "La app está publicada en App Store y Google Play, con widget y Apple Watch, y cada cambio pasa por tres ambientes (pruebas, QA y producción) con trazas de extremo a extremo antes de llegar a los jugadores.",
      },
      EN: {
        topic: "Reliability",
        client: "FUTTEM",
        about: "Mobile app in production, Colombia.",
        sector: "Sports",
        problem: "An app in production with real users that could not stop every time something changed.",
        solution: "Three separate environments, controlled deployments and end to end tracing.",
        why:
          "The app is live on the App Store and Google Play, with a widget and Apple Watch, and every change goes through three environments (testing, QA and production) with end to end traces before it reaches the players.",
      },
    },
  },
  {
    slug: "tata",
    country: "CO",
    links: [{ label: "Tata", href: "https://www.tata.com.co/" }],
    metrics: [
      { value: "41", label: { ES: "días del primer commit a la primera venta real", EN: "days from the first commit to the first real sale" } },
      { value: "9", label: { ES: "medios de pago con Wompi, sin salir de la tienda", EN: "payment methods through Wompi, without leaving the store" } },
      { value: "3", label: { ES: "caminos independientes para confirmar cada pago", EN: "independent paths to confirm every payment" } },
    ],
    metricsSource: { ES: "Verificable en el código y en tata.com.co, octubre de 2026.", EN: "Verifiable in the code and on tata.com.co, October 2026." },
    tools: ["medusa", "nextjs", "postgresql", "redis", "railway", "cloudflare", "whatsappBusiness", "resend", "gemini", "posthog", "sentry"],
    howItWorks: {
      title: { ES: "Cómo funciona la tienda", EN: "How the store works" },
      intro: {
        ES: "Una tienda propia sobre Medusa y Next.js, pensada para que la marca venda tranquila: el catálogo se mantiene desde el admin, cada pago se confirma por más de un camino y cada venta llega al equipo en el momento.",
        EN: "A store of its own on Medusa and Next.js, built so the brand can sell with peace of mind: the catalog is kept from the admin, every payment is confirmed through more than one path and every sale reaches the team the moment it happens.",
      },
      steps: [
        {
          title: { ES: "El catálogo sale del archivo de la marca", EN: "The catalog comes from the brand's own file" },
          body: {
            ES: "Precios, colores y tallas se cargan desde la hoja de cálculo de Tata. Una sincronización cambia precios y fotos sin recrear productos, así el inventario y los enlaces no se pierden, y cada cambio de precio limpia la caché de la tienda.",
            EN: "Prices, colors and sizes are loaded from Tata's spreadsheet. A sync updates prices and photos without recreating products, so inventory and links are never lost, and every price change clears the store's cache.",
          },
        },
        {
          title: { ES: "Fotos que se ven igual en cualquier pantalla", EN: "Photos that look the same on any screen" },
          body: {
            ES: "Cada foto se normaliza a sRGB y se guarda en varias medidas WebP, de 320 a 2048 píxeles, servidas desde Cloudflare. Cada color tiene sus propias fotos, y el admin genera imágenes nuevas con IA a partir de la prenda real: quedan en borrador hasta que alguien del equipo las aprueba.",
            EN: "Every photo is normalized to sRGB and stored in several WebP sizes, from 320 to 2048 pixels, served from Cloudflare. Each color has its own photos, and the admin generates new images with AI from the real garment: they stay as drafts until someone on the team approves them.",
          },
        },
        {
          title: { ES: "Un checkout con todos los medios de pago", EN: "A checkout with every payment method" },
          body: {
            ES: "El pago va por la API de Wompi sin salir de la tienda: tarjeta, PSE, Nequi, transferencia Bancolombia, QR, DaviPlata y más. El total lo calcula el servidor y lo firma, y si el carrito cambió después de intentar pagar, el pago no se marca como aprobado.",
            EN: "Payment goes through Wompi's API without leaving the store: card, PSE, Nequi, Bancolombia transfer, QR, DaviPlata and more. The server computes and signs the total, and if the cart changed after the payment attempt, the payment is not marked as approved.",
          },
        },
        {
          title: { ES: "Ningún pago aprobado se queda sin pedido", EN: "No approved payment is left without an order" },
          body: {
            ES: "Cada pago se confirma por tres caminos independientes: la verificación al volver del banco, el aviso firmado de Wompi y una revisión cada cinco minutos de los pagos aprobados que no tienen pedido. Los tres comparten un candado, así un pedido nunca se crea dos veces.",
            EN: "Every payment is confirmed through three independent paths: the check when the buyer returns from the bank, Wompi's signed notice and a review every five minutes of approved payments that have no order. The three share a lock, so an order is never created twice.",
          },
        },
        {
          title: { ES: "Cada venta llega por WhatsApp", EN: "Every sale arrives on WhatsApp" },
          body: {
            ES: "Al confirmarse el pago, el cliente recibe su pedido por WhatsApp con un resumen en PDF y por correo, y el equipo recibe el aviso de la venta con los productos, el total y un botón directo al admin.",
            EN: "Once the payment is confirmed, the customer gets the order on WhatsApp with a PDF summary and by email, and the team gets the sale alert with the products, the total and a button straight to the admin.",
          },
        },
        {
          title: { ES: "Pruebas y producción, separadas del todo", EN: "Testing and production, fully apart" },
          body: {
            ES: "La tienda corre en Railway detrás de Cloudflare, con un ambiente de pruebas propio: su base de datos, su caché, sus fotos y sus llaves de pago de prueba. Cada cambio se compila en cada revisión y solo se despliega desde el repositorio.",
            EN: "The store runs on Railway behind Cloudflare, with its own testing environment: its database, its cache, its photos and its test payment keys. Every change is built on every review and is only deployed from the repository.",
          },
        },
      ],
      note: {
        ES: "Del primer commit a la primera venta real pasaron 41 días.",
        EN: "Forty one days went by from the first commit to the first real sale.",
      },
    },
    images: [
      {
        src: "/projects/tata/home-desktop.webp",
        width: 2880,
        height: 1800,
        alt: { ES: "La página de inicio de la tienda de Tata", EN: "The home page of Tata's store" },
      },
      {
        src: "/projects/tata/home-mobile.webp",
        width: 603,
        height: 1311,
        alt: { ES: "La tienda de Tata en un iPhone", EN: "Tata's store on an iPhone" },
      },
      {
        src: "/projects/tata/categoria-desktop.webp",
        width: 2880,
        height: 1800,
        alt: { ES: "La categoría de conjuntos, con colores por producto", EN: "The sets category, with colors per product" },
      },
      {
        src: "/projects/tata/producto-mobile.webp",
        width: 603,
        height: 1311,
        alt: { ES: "Una ficha de producto en el celular: color, talla y bolsa", EN: "A product page on the phone: color, size and bag" },
      },
      {
        src: "/projects/tata/producto-desktop.webp",
        width: 2880,
        height: 1800,
        alt: { ES: "Ficha de producto con galería, colores y tallas", EN: "Product page with gallery, colors and sizes" },
      },
      {
        src: "/projects/tata/carrito-desktop.webp",
        width: 2880,
        height: 1800,
        alt: { ES: "La bolsa con el resumen del pedido, los medios de pago y los de envío", EN: "The bag with the order summary, payment methods and shipping options" },
      },
      {
        src: "/projects/tata/checkout-desktop.webp",
        width: 2880,
        height: 1800,
        alt: { ES: "El checkout en tres pasos: información, envío y pago", EN: "The three step checkout: details, shipping and payment" },
      },
      {
        src: "/projects/tata/categoria-mobile.webp",
        width: 603,
        height: 1311,
        alt: { ES: "La categoría de conjuntos en el celular", EN: "The sets category on the phone" },
      },
    ],
    copy: {
      ES: {
        topic: "Comercio electrónico",
        client: "Tata",
        about: "Marca de ropa deportiva para mujer, Colombia.",
        sector: "Moda y retail",
        problem: "Una marca de ropa deportiva quería vender en línea con la calma de las grandes marcas, sin perder un solo pago.",
        solution: "Una tienda propia sobre Medusa y Next.js, con Wompi, WhatsApp y fotos con IA que el equipo aprueba antes de publicar.",
        why: "Del primer commit a la primera venta real pasaron 41 días. Cada pago se confirma por tres caminos independientes, cada venta llega al equipo por WhatsApp y el catálogo se mantiene desde el admin, sin tocar código.",
        headline: "Del primer commit a la primera venta real en 41 días.",
      },
      EN: {
        topic: "Ecommerce",
        client: "Tata",
        about: "Women's activewear brand, Colombia.",
        sector: "Fashion and retail",
        problem: "An activewear brand wanted to sell online with the calm of the big brands, without losing a single payment.",
        solution: "A store of its own on Medusa and Next.js, with Wompi, WhatsApp and AI photos the team approves before they go live.",
        why: "Forty one days went by from the first commit to the first real sale. Every payment is confirmed through three independent paths, every sale reaches the team on WhatsApp and the catalog is kept from the admin, without touching code.",
        headline: "From the first commit to the first real sale in 41 days.",
      },
    },
  },
  {
    slug: "ia-multicanal",
    country: "CO",
    links: [
      { label: "Imagiq", href: "https://www.imagiq.com/" },
      { label: "Accesify", href: "https://www.accesify.com/" },
      { label: "Fridoom", href: "https://fridoom.com/" },
    ],
    tools: [
      "openai",
      "langgraph",
      "whatsappBusiness",
      "instagram",
      "metaGraphApi",
      "nestjs",
      "postgresql",
    ],
    images: [
      {
        src: "/projects/ia-multicanal/imagiq.png",
        framed: true,
        width: 706,
        height: 1453,
        alt: {
          ES: "Asistente de IA de Imagiq respondiendo en la web",
          EN: "Imagiq's AI assistant answering on the web",
        },
      },
      {
        src: "/projects/ia-multicanal/accesify.png",
        framed: true,
        width: 706,
        height: 1453,
        alt: {
          ES: "Asistente de IA de Accesify respondiendo por WhatsApp",
          EN: "Accesify's AI assistant answering over WhatsApp",
        },
      },
      {
        src: "/projects/ia-multicanal/fridoom.png",
        framed: true,
        width: 706,
        height: 1453,
        alt: {
          ES: "Asistente de IA de Fridoom respondiendo dentro de la app",
          EN: "Fridoom's AI assistant answering inside the app",
        },
      },
    ],
    copy: {
      ES: {
        topic: "IA multicanal",
        client: "Imagiq, Accesify y Fridoom",
        about: "Comercio y finanzas personales en Colombia.",
        sector: "Atención al cliente",
        problem: "Clientes que escriben por WhatsApp, Instagram y la web a toda hora, con las mismas preguntas.",
        solution: "Un agente de IA conectado al catálogo, al stock y a las tiendas, que responde en cada canal.",
        why: "Una sola inteligencia para todos los canales, con respuestas al instante y el equipo libre para vender.",
        headline: "Una sola inteligencia para todos los canales.",
      },
      EN: {
        topic: "Multichannel AI",
        client: "Imagiq, Accesify and Fridoom",
        about: "Commerce and personal finance in Colombia.",
        sector: "Customer support",
        problem: "Customers writing on WhatsApp, Instagram and the web at all hours, with the same questions.",
        solution: "An AI agent connected to the catalog, stock and stores, that answers on every channel.",
        why: "One intelligence for every channel, with instant answers and the team free to sell.",
        headline: "One intelligence for every channel.",
      },
    },
  },
];

export function findCase(slug: string): CaseStudy | undefined {
  return CASES.find((c) => c.slug === slug);
}

/**
 * A project without a case study of its own. It still gets a page: the live
 * site recorded scrolling, the screenshots we have and the link. Nothing is
 * claimed about the work beyond the one line the team supplied.
 */
export type MoreProject = {
  /** Also its URL segment. */
  key: string;
  name: string;
  image: { src: string; width: number; height: number };
  href?: string;
  desc: Record<Locale, string>;
  /** A phone capture; the project list shows it on small screens instead of the desktop one. */
  mobileImage?: string;
  /** Recording of the live site, shown at the top of the project page. */
  video?: string;
  /** Screenshots for the project page. */
  gallery?: CaseImage[];
};

export const MORE_PROJECTS: MoreProject[] = [
  {
    key: "attosound",
    name: "Attosound",
    image: { src: "/projects/atto/home.png", width: 2880, height: 1800 },
    href: "https://www.attosound.com/",
    desc: {
      ES: "Plataforma de audio social que conecta la telefonía pública con la app en tiempo real.",
      EN: "Social audio platform that connects the public phone network with the app in real time.",
    },
    gallery: [
      {
        src: "/projects/atto/home.png",
        width: 2880,
        height: 1800,
        alt: { ES: "Página de inicio de Attosound", EN: "Attosound home page" },
      },
      {
        src: "/projects/atto/mobile.webp",
        width: 604,
        height: 1308,
        alt: { ES: "Attosound en un iPhone", EN: "Attosound on an iPhone" },
      },
    ],
  },
  {
    key: "minnesota",
    name: "Minnesota",
    image: { src: "/projects/minnesota/hero-desktop.webp", width: 2880, height: 1800 },
    href: "https://www.minnesotaent.net/",
    desc: {
      ES: "Estudio de grabación en Miami.",
      EN: "Recording studio in Miami.",
    },
    video: "/videos/proyectos/minnesota.mp4",
    gallery: [
      {
        src: "/projects/minnesota/hero-desktop.webp",
        width: 2000,
        height: 1250,
        alt: { ES: "Portada de Minnesota en escritorio", EN: "Minnesota home page on desktop" },
      },
      {
        src: "/projects/minnesota/films-desktop.webp",
        width: 2000,
        height: 1250,
        alt: { ES: "Catálogo de películas de Minnesota", EN: "Minnesota films catalogue" },
      },
      {
        src: "/projects/minnesota/records-desktop.webp",
        width: 2000,
        height: 1250,
        alt: { ES: "Sección de música de Minnesota", EN: "Minnesota records section" },
      },
      {
        src: "/projects/minnesota/management-desktop.webp",
        width: 2000,
        height: 1250,
        alt: { ES: "Sección de management de Minnesota", EN: "Minnesota management section" },
      },
      {
        src: "/projects/minnesota/hero-mobile.webp",
        width: 780,
        height: 1688,
        alt: { ES: "Portada de Minnesota en celular", EN: "Minnesota home page on a phone" },
      },
    ],
  },
  {
    key: "lenspr",
    name: "LensPR",
    image: { src: "/projects/lenspr/home.webp", width: 2880, height: 1800 },
    href: "https://www.lenspr.com/es",
    desc: {
      ES: "La agencia de relaciones públicas más grande de Latam.",
      EN: "The largest public relations agency in Latin America.",
    },
    video: "/videos/proyectos/lenspr.mp4",
    gallery: [
      {
        src: "/projects/lenspr/home.webp",
        width: 2000,
        height: 1250,
        alt: { ES: "Página de inicio de LensPR", EN: "LensPR home page" },
      },
      {
        src: "/projects/lenspr/mobile.webp",
        width: 604,
        height: 1308,
        alt: { ES: "El sitio de LensPR en un iPhone", EN: "The LensPR site on an iPhone" },
      },
    ],
  },
  {
    key: "fridoom",
    name: "Fridoom",
    image: { src: "/projects/fridoom/home.webp", width: 2560, height: 1600 },
    href: "https://fridoom.com/",
    desc: {
      ES: "Educación financiera con más de 200.000 seguidores.",
      EN: "Financial education with more than 200,000 followers.",
    },
    video: "/videos/proyectos/fridoom.mp4",
    gallery: [
      {
        src: "/projects/fridoom/home.webp",
        width: 2000,
        height: 1250,
        alt: { ES: "Página de inicio de Fridoom", EN: "Fridoom home page" },
      },
      {
        src: "/projects/fridoom/ipad.webp",
        device: "ipad",
        width: 834,
        height: 1210,
        alt: { ES: "Fridoom en un iPad", EN: "Fridoom on an iPad" },
      },
      {
        src: "/projects/fridoom/mobile.webp",
        width: 604,
        height: 1308,
        alt: { ES: "Fridoom en un iPhone", EN: "Fridoom on an iPhone" },
      },
    ],
  },
  {
    key: "accesify",
    name: "Accesify",
    image: { src: "/projects/accesify/home.webp", width: 2880, height: 1500 },
    mobileImage: "/projects/accesify/mobile.webp",
    href: "https://www.accesify.com/",
    desc: {
      ES: "Tienda en línea de accesorios para celulares: fundas para iPhone y Samsung, protectores de pantalla y más.",
      EN: "Online store for phone accessories: iPhone and Samsung cases, screen protectors and more.",
    },
    video: "/videos/proyectos/accesify.mp4",
    gallery: [
      {
        src: "/projects/accesify/home.webp",
        width: 2880,
        height: 1500,
        alt: { ES: "Tienda en línea de Accesify", EN: "Accesify online store" },
      },
      {
        src: "/projects/accesify/mobile.webp",
        width: 804,
        height: 1240,
        alt: { ES: "La tienda de Accesify en un iPhone", EN: "The Accesify store on an iPhone" },
      },
    ],
  },
  {
    key: "relatos",
    name: "Relatos por Venezuela",
    image: { src: "/projects/relatos/home.webp", width: 1920, height: 1200 },
    href: "https://www.relatosporvenezuela.org/",
    desc: {
      ES: "Cortometrajes convertidos en ayuda humanitaria: dona desde US$5, accede a la colección y financia la asistencia tras el terremoto.",
      EN: "Short films turned into humanitarian aid: donate from US$5, unlock the collection and fund relief after the earthquake.",
    },
    video: "/videos/proyectos/relatos.mp4",
    gallery: [
      {
        src: "/projects/relatos/home.webp",
        width: 1920,
        height: 1200,
        alt: { ES: "Página de inicio de Relatos por Venezuela", EN: "Relatos por Venezuela home page" },
      },
      {
        src: "/projects/relatos/home-mobile.webp",
        width: 780,
        height: 1688,
        alt: { ES: "Relatos por Venezuela en celular", EN: "Relatos por Venezuela on a phone" },
      },
    ],
  },
  {
    key: "piebald-capital",
    name: "Piebald Capital",
    image: { src: "/projects/piebald/home.webp", width: 2880, height: 1800 },
    mobileImage: "/projects/piebald/mobile.webp",
    href: "https://www.piebaldcapital.com/",
    desc: {
      ES: "Sitio de una firma de capital para activos alternativos en México, Estados Unidos y España, y el sistema que encuentra y sigue cada negocio de crédito.",
      EN: "Website for a capital firm in alternative assets across Mexico, the United States and Spain, and the system that finds and tracks every lending deal.",
    },
    gallery: [
      {
        src: "/projects/piebald/home.webp",
        width: 2880,
        height: 1800,
        alt: { ES: "Página de inicio de Piebald Capital", EN: "Piebald Capital home page" },
      },
      {
        src: "/projects/piebald/mobile.webp",
        width: 804,
        height: 1740,
        alt: { ES: "Piebald Capital en celular", EN: "Piebald Capital on a phone" },
      },
    ],
  },
  {
    key: "hookdata",
    name: "HookData",
    image: { src: "/projects/hookdata/web.webp", width: 1920, height: 1018 },
    mobileImage: "/projects/hookdata/app.webp",
    href: "https://app.hookdata.io/",
    desc: {
      ES: "App móvil y web para creadoras de TikTok Shop: los correos de marcas llegan filtrados y con la respuesta lista para aprobar.",
      EN: "Mobile and web app for TikTok Shop creators: brand emails arrive filtered, with a reply ready to approve.",
    },
    gallery: [
      {
        src: "/projects/hookdata/app.webp",
        width: 1080,
        height: 2348,
        alt: { ES: "El buzón de HookData en la app móvil", EN: "The HookData inbox in the mobile app" },
      },
    ],
  },
];
