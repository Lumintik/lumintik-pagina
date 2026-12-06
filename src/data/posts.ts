import type { Locale } from "@/lib/locale";

/** A numbered point inside a section: a short lead in bold and its explanation. */
export type PostItem = { title: string; text: string };

export type PostSection = {
  heading: string;
  paragraphs: string[];
  /** A numbered list shown after the paragraphs. */
  items?: PostItem[];
  /** Paragraphs that follow the list. */
  closing?: string[];
};

/** A downloadable guide behind a short form, with a call to book a call. */
export type LeadMagnet = {
  /** Public path of the PDF, shown once the form is sent. */
  pdf: string;
  /** Booking page, always visible. */
  calendly: string;
  /** What the lead email names as the service, so the lead is told apart from a quote. */
  service: string;
  /** Texts of the closing block that change with the guide; the rest come from messages. */
  copy?: Record<Locale, LeadMagnetCopy>;
};

export type LeadMagnetCopy = Partial<{
  title: string;
  idea: string;
  ideaPlaceholder: string;
  successBody: string;
}>;

export type PostCopy = {
  title: string;
  excerpt: string;
  sections: PostSection[];
};

export type Post = {
  slug: string;
  /** ISO date of publication. */
  date: string;
  /** ISO date of the last substantive edit, when it differs from the publication. */
  updated?: string;
  /** Short topics, used as keywords and shown under the title. */
  tags?: string[];
  /** Slug of the case study the post expands on, linked at the end. */
  relatedCase?: string;
  /** A guide offered at the end of the post in exchange for contact details. */
  leadMagnet?: LeadMagnet;
  author: { name: string; avatar: string };
  cover: { src: string; width: number; height: number; alt: Record<Locale, string> };
  copy: Record<Locale, PostCopy>;
};

const LUMINTIK = { name: "Lumintik", avatar: "/lumintik-icon.png" };

/**
 * The posts, newest first. Most expand on a published case study or on work
 * done for it; every figure in those was measured on the live product or is
 * verifiable in its code, and nothing here goes beyond that. The rest are
 * practical guides on how we work, with no clients, results or prices in them.
 */
export const POSTS: Post[] = [
  {
    slug: "como-editamos-videos-con-ia",
    date: "2026-12-06",
    author: LUMINTIK,
    cover: {
      src: "/blog/como-editamos-videos-con-ia.png",
      width: 2000,
      height: 1250,
      alt: {
        ES: "Portada de la guía de Lumintik «Cómo editamos un video en minutos con IA»",
        EN: "Cover of Lumintik's guide on how we edit a video in minutes with AI",
      },
    },
    tags: ["Contenido", "Inteligencia artificial", "Automatización"],
    leadMagnet: {
      pdf: "/guias/lumintik-guia-como-editamos-videos-con-ia.pdf",
      calendly: "https://calendly.com/andrey-lumintik/30min",
      service: "Guía: cómo editamos videos con IA",
      copy: {
        ES: {
          title: "¿Quieres este sistema de edición para tu empresa? Hablemos.",
          idea: "Cuéntanos qué videos hacen hoy (opcional)",
          ideaPlaceholder: "Por ejemplo: grabamos dos reels a la semana y editarlos nos toma un día",
          successBody: "Descárgala aquí. Si quieres este sistema para tu empresa, agenda la llamada de 30 minutos.",
        },
        EN: {
          title: "Want this editing system for your company? Let's talk.",
          idea: "Tell us about the videos you make today (optional)",
          ideaPlaceholder: "For example: we record two reels a week and editing them takes us a day",
          successBody: "Download it here. If you'd like this system for your company, book the 30 minute call.",
        },
      },
    },
    copy: {
      ES: {
        title: "Cómo editamos un video en minutos con IA",
        excerpt:
          "Grabamos de corrido y un sistema hecho por nosotros corta los silencios y los errores, pone subtítulos y gráficas, deja el color y el sonido listos y revisa todo antes de publicar. Estos son los cinco pasos, para que los apliques en tu negocio.",
        sections: [
          {
            heading: "La idea: la persona graba y aprueba, la máquina repite",
            paragraphs: [
              "Editar un video a mano es repetir lo mismo cada vez: buscar los errores, cortar los silencios, escribir los subtítulos, ajustar el color y el volumen. Todo eso sigue reglas, y lo que sigue reglas se puede automatizar.",
              "Un ejemplo real de uno de nuestros videos: una toma en bruto de 4:24 quedó en un video final de 2:44, con 67 cortes que hizo el sistema solo. La persona grabó de corrido y aprobó el resultado.",
            ],
          },
          {
            heading: "Los 5 pasos",
            paragraphs: ["Así funciona, de la grabación a la publicación:"],
            items: [
              {
                title: "Graba de corrido con teleprompter.",
                text: "El guion va en la pantalla del celular y se graba en una sola toma con plano fijo. Si te equivocas, repites la frase completa y sigues. Luz y sonido siempre iguales.",
              },
              {
                title: "La IA transcribe y corta.",
                text: "Transcribe palabra por palabra con su tiempo exacto y con eso quita silencios, arranques en falso y frases repetidas (se queda con el último intento completo), dejando un respiro corto entre frases.",
              },
              {
                title: "Subtítulos y gráficas salen del texto.",
                text: "Como ya sabe qué dijiste y cuándo, pone subtítulos cortos y convierte cifras en gráficas y marcas en logos, todo centrado y fuera de la zona que tapan los botones de la red.",
              },
              {
                title: "Color y sonido con recetas fijas.",
                text: "Un preset de color aprobado una vez y una cadena de audio que limpia la voz y la deja al volumen que piden las redes (−14 LUFS). Música solo con licencia.",
              },
              {
                title: "Jueces automáticos antes de publicar.",
                text: "Veintidós revisiones automáticas buscan cortes a mitad de palabra, textos fuera de la pantalla, cuadros negros, elementos descentrados y volumen fuera de rango. Si una falla, el video no sale.",
              },
            ],
            closing: [
              "La guía en PDF trae además un checklist para antes de grabar, al grabar, en la edición y antes de publicar.",
            ],
          },
          {
            heading: "¿Lo quieres para tu empresa?",
            paragraphs: [
              "Cada negocio tiene su marca, sus reglas y sus redes. En Lumintik construimos este sistema a la medida: tú grabas y apruebas, y el resto sale solo con tu estilo.",
            ],
          },
        ],
      },
      EN: {
        title: "How we edit a video in minutes with AI",
        excerpt:
          "We record in one take and a system we built cuts the silences and mistakes, adds captions and graphics, sets color and sound, and checks everything before it goes out. These are the five steps, so you can apply them to your business.",
        sections: [
          {
            heading: "The idea: people record and approve, the machine repeats",
            paragraphs: [
              "Editing a video by hand means doing the same things every time: finding mistakes, cutting silences, writing captions, adjusting color and volume. All of that follows rules, and whatever follows rules can be automated.",
              "A real example from one of our videos: a 4:24 raw take became a 2:44 final video, with 67 cuts made by the system on its own. The person recorded in one take and approved the result.",
            ],
          },
          {
            heading: "The 5 steps",
            paragraphs: ["This is how it works, from recording to publishing:"],
            items: [
              {
                title: "Record in one take with a teleprompter.",
                text: "The script is on the phone screen and you record a single take with a fixed shot. If you slip, repeat the whole sentence and keep going. Same light and sound every time.",
              },
              {
                title: "AI transcribes and cuts.",
                text: "It transcribes word by word with exact timing and uses that to remove silences, false starts and repeated lines (keeping the last complete attempt), leaving a short breath between sentences.",
              },
              {
                title: "Captions and graphics come from the text.",
                text: "Since it knows what you said and when, it adds short captions and turns figures into charts and brands into logos, all centered and clear of the area covered by the app's buttons.",
              },
              {
                title: "Color and sound from fixed recipes.",
                text: "A color preset approved once and an audio chain that cleans the voice and sets it to the loudness social platforms expect (−14 LUFS). Licensed music only.",
              },
              {
                title: "Automatic checks before publishing.",
                text: "Twenty-two automatic checks look for cuts mid-word, text off screen, black frames, off-center elements and loudness out of range. If one fails, the video does not go out.",
              },
            ],
            closing: [
              "The PDF guide (in Spanish) also includes a checklist for before recording, while recording, during editing and before publishing.",
            ],
          },
          {
            heading: "Want it for your company?",
            paragraphs: [
              "Every business has its own brand, rules and channels. At Lumintik we build this system to fit yours: you record and approve, and the rest comes out in your style.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "como-empezar-tu-app",
    date: "2026-11-18",
    author: LUMINTIK,
    cover: {
      src: "/blog/como-empezar-tu-app.png",
      width: 2000,
      height: 1250,
      alt: {
        ES: "Portada de la guía de Lumintik «Cómo empezar tu app»",
        EN: "Cover of Lumintik's guide on how to start your app",
      },
    },
    tags: ["Emprendimiento", "MVP", "Desarrollo de apps"],
    leadMagnet: {
      pdf: "/guias/lumintik-guia-como-empezar-tu-app.pdf",
      calendly: "https://calendly.com/andrey-lumintik/30min",
      service: "Guía: cómo empezar tu app",
    },
    copy: {
      ES: {
        title: "Cómo empezar tu app: los primeros pasos antes de programar",
        excerpt:
          "Tienes una idea para una app y no sabes por dónde empezar. Estos son los pasos que damos con cada emprendedor antes de escribir una línea de código: validar el problema, definir el MVP, escoger cómo construirla, seguir una ruta de 90 días y esquivar los errores más comunes.",
        sections: [
          {
            heading: "Valida el problema",
            paragraphs: [
              "Antes de pensar en pantallas, confirma que el problema existe y que a alguien le duele lo suficiente como para cambiar lo que hace hoy. Busca tres cosas: que pase seguido, que hoy lo resuelvan a medias (con WhatsApp, Excel o a mano) y que les cueste tiempo o plata.",
              "Pregúntales a personas que viven el problema hoy. No a tu familia ni a tus amigos: te quieren y te van a decir que sí. Entre 10 y 15 conversaciones de unos 20 minutos, una por una, suelen bastar. Cuando las respuestas se empiezan a repetir, ya tienes un patrón.",
              "Estas son las cinco preguntas para esas conversaciones:",
            ],
            items: [
              { title: "«Cuéntame de la última vez que te pasó. ¿Qué hiciste?»", text: "Habla de hechos, no de opiniones." },
              { title: "«¿Cómo lo resuelves hoy?»", text: "Te muestra tu competencia real: a veces es un cuaderno o un grupo de WhatsApp." },
              { title: "«¿Qué es lo más molesto de hacerlo así?»", text: "Te da el dolor con sus propias palabras." },
              { title: "«¿Has buscado o pagado algo para resolverlo?»", text: "Si nunca buscó una solución, quizá no le duele tanto." },
              { title: "«¿Conoces a alguien más a quien le pase?»", text: "Te consigue la siguiente entrevista." },
            ],
            closing: [
              "Evita las preguntas que empujan la respuesta, como «¿Usarías una app que…?» o «¿Cuánto pagarías por…?». Por cortesía, casi todo el mundo dice que sí. Pregunta por lo que la gente hizo, no por lo que haría.",
              "Vas bien cuando la gente te cuenta el problema antes de que se lo menciones, ya intentó resolverlo por su cuenta y te pide que le avises cuando esté listo.",
            ],
          },
          {
            heading: "Define tu MVP",
            paragraphs: [
              "El MVP (producto mínimo viable) es la versión más pequeña de tu app que resuelve el problema principal. No es una versión mala de la app completa: es la parte que tiene que funcionar sí o sí para que alguien la use y vuelva. Todo lo demás puede esperar.",
              "Una prueba rápida: si tu app solo hiciera eso, ¿alguien la usaría? Si la respuesta es sí, ahí está tu primera versión.",
              "Un ejemplo inventado: «Mandados del barrio», una app de domicilios para las tiendas de un barrio. En la primera versión entra lo esencial: ver las tiendas y sus productos, armar un pedido y pagar en efectivo al recibir, que la tienda lo confirme, saber si va en camino y entrar con el número de celular. Las reseñas, el pago en línea, el panel de estadísticas, el mapa en tiempo real y los cupones quedan para después.",
              "Ese MVP tiene que probar una sola cosa: que los vecinos piden y las tiendas despachan. Si eso funciona con unas pocas tiendas, lo demás se construye sobre algo que ya sirve.",
            ],
          },
          {
            heading: "Elige cómo construirla",
            paragraphs: [
              "Hay tres caminos. Ninguno es el mejor siempre: depende de qué tan única es tu idea y de qué tan rápido necesitas probarla.",
            ],
            items: [
              {
                title: "Sin código (no-code)",
                text: "Herramientas visuales para armar la app sin programar. Sirve para validar rápido una idea sencilla, con pocos usuarios: arrancas pronto y haces cambios tú mismo. Se queda corto con lógica compleja o mucho uso, y dependes de la plataforma.",
              },
              {
                title: "Plantilla",
                text: "Una app base ya hecha (tienda, reservas, directorio) que se adapta a tu marca. Conviene cuando tu negocio funciona como muchos otros que ya existen: buena parte está resuelta y sales antes. A cambio, cuesta salirse de lo que trae y tu app se parece a otras.",
              },
              {
                title: "Desarrollo a la medida",
                text: "Un equipo diseña y programa la app para tu caso. Conviene cuando lo que te diferencia es cómo funciona la app, o cuando necesitas crecer sin rehacerla. Hace exactamente lo que necesitas y el código es tuyo; pide más tiempo al inicio y un equipo de confianza.",
              },
            ],
            closing: [
              "Un camino no cierra el otro. Muchas apps arrancan sin código para validar y pasan a desarrollo a la medida cuando ya tienen usuarios que lo justifican.",
              "Para decidir, respóndete tres preguntas: ¿lo que hace especial a tu idea ya existe en una plantilla? ¿Qué pasa si la idea funciona y llegan muchos usuarios de golpe? ¿Quién va a mantener la app cuando ya esté en uso?",
            ],
          },
          {
            heading: "Tu ruta de 90 días",
            paragraphs: [
              "Una ruta de referencia para pasar de la idea a tus primeros usuarios en unos tres meses. Los tiempos cambian según el alcance; el orden, no.",
            ],
            items: [
              {
                title: "Semanas 1 y 2: descubrimiento",
                text: "Entrevistas, problema y usuario definidos, funciones priorizadas. Terminas con un documento corto con el problema, el usuario y la lista del MVP.",
              },
              {
                title: "Semanas 3 y 4: diseño",
                text: "Flujos y pantallas, y un prototipo que se puede tocar, probado con cinco personas.",
              },
              {
                title: "Semanas 5 a 10: construcción del MVP",
                text: "Se programa por partes y cada semana revisas algo que ya funciona. Al final tienes la app funcionando en un ambiente de pruebas.",
              },
              {
                title: "Semanas 11 y 12: primeros usuarios",
                text: "Publicas para un grupo pequeño y abres un canal para escuchar sus comentarios.",
              },
              {
                title: "Semana 13 en adelante: medición",
                text: "Revisas qué usan, dónde se traban y quién vuelve, y armas la lista de lo que sigue.",
              },
            ],
            closing: [
              "Al cierre de cada fase decides: seguir, ajustar o parar. Parar a tiempo también es un buen resultado.",
              "Al principio bastan tres números: cuántas personas se registran y completan la acción principal, cuántas vuelven la semana siguiente y cuántas la recomiendan o invitan a alguien más.",
            ],
          },
          {
            heading: "Los errores más comunes",
            paragraphs: ["Todos tienen arreglo, y sale más barato evitarlos desde el principio."],
            items: [
              { title: "Construir antes de validar", text: "Meses de trabajo para descubrir que el problema no le dolía a nadie." },
              { title: "Meter todo en la primera versión", text: "Cada función extra retrasa el lanzamiento y confunde a quien la usa." },
              {
                title: "Copiar a las apps grandes",
                text: "Lo que ves hoy es el resultado de años de versiones. WhatsApp empezó mostrando solo el estado de tus contactos.",
              },
              { title: "Escoger la tecnología por moda", text: "Lo que importa es qué necesita tu usuario y quién va a mantener la app." },
              { title: "Lanzar sin medir", text: "Si no sabes qué hacen las personas dentro de la app, no sabes qué arreglar." },
            ],
            closing: [
              "Si quieres tener todo esto a mano, aquí abajo puedes recibir la guía completa en PDF. Y si ya tienes una idea, agenda una llamada y la revisamos juntos.",
            ],
          },
        ],
      },
      EN: {
        title: "How to start your app: the first steps before writing code",
        excerpt:
          "You have an idea for an app and don't know where to start. These are the steps we take with every founder before writing a line of code: validate the problem, define the MVP, choose how to build it, follow a 90 day roadmap and avoid the most common mistakes.",
        sections: [
          {
            heading: "Validate the problem",
            paragraphs: [
              "Before thinking about screens, make sure the problem exists and that it hurts someone enough to change what they do today. Look for three things: that it happens often, that people solve it halfway today (with WhatsApp, a spreadsheet or by hand) and that it costs them time or money.",
              "Ask people who live with the problem today. Not your family or friends: they love you and will tell you yes. Between 10 and 15 one to one conversations of about 20 minutes are usually enough. When the answers start repeating, you have a pattern.",
              "These are the five questions for those conversations:",
            ],
            items: [
              { title: "“Tell me about the last time it happened. What did you do?”", text: "It talks about facts, not opinions." },
              { title: "“How do you solve it today?”", text: "It shows you your real competition: sometimes it is a notebook or a WhatsApp group." },
              { title: "“What is the most annoying part of doing it that way?”", text: "It gives you the pain in their own words." },
              { title: "“Have you looked for or paid for something to solve it?”", text: "If they never looked for a solution, maybe it doesn't hurt that much." },
              { title: "“Do you know anyone else it happens to?”", text: "It gets you your next interview." },
            ],
            closing: [
              "Avoid questions that push the answer, like “Would you use an app that…?” or “How much would you pay for…?”. Out of politeness, almost everyone says yes. Ask about what people did, not what they would do.",
              "You are on the right track when people describe the problem before you mention it, have already tried to solve it on their own and ask you to let them know when it is ready.",
            ],
          },
          {
            heading: "Define your MVP",
            paragraphs: [
              "The MVP (minimum viable product) is the smallest version of your app that solves the main problem. It is not a bad version of the full app: it is the part that has to work no matter what for someone to use it and come back. Everything else can wait.",
              "A quick test: if your app only did that, would anyone use it? If the answer is yes, that is your first version.",
              "A made up example: “Neighborhood errands”, a delivery app for the shops in a neighborhood. The first version holds the essentials: browse the shops and their products, place an order and pay cash on delivery, have the shop confirm it, see whether it is on its way and sign in with a phone number. Reviews, online payment, a sales dashboard, a live map and coupons come later.",
              "That MVP has to prove one thing only: that neighbors order and shops deliver. If that works with a few shops, everything else is built on something that already works.",
            ],
          },
          {
            heading: "Choose how to build it",
            paragraphs: [
              "There are three paths. None is always the best: it depends on how unique your idea is and how fast you need to test it.",
            ],
            items: [
              {
                title: "No-code",
                text: "Visual tools to put the app together without programming. Good for quickly validating a simple idea with few users: you start soon and make changes yourself. It falls short with complex logic or heavy use, and you depend on the platform.",
              },
              {
                title: "Template",
                text: "A ready made base app (store, bookings, directory) adapted to your brand. It fits when your business works like many others that already exist: much of it is solved and you launch sooner. In exchange, it is hard to go beyond what it ships with and your app looks like others.",
              },
              {
                title: "Custom development",
                text: "A team designs and builds the app for your case. It fits when what sets you apart is how the app works, or when you need to grow without rebuilding it. It does exactly what you need and the code is yours; it takes more time up front and a team you trust.",
              },
            ],
            closing: [
              "One path does not rule out the other. Many apps start with no-code to validate and move to custom development once they have users who justify it.",
              "To decide, answer three questions: does what makes your idea special already exist in a template? What happens if the idea works and lots of users arrive at once? Who will maintain the app once it is in use?",
            ],
          },
          {
            heading: "Your 90 day roadmap",
            paragraphs: [
              "A reference roadmap to go from the idea to your first users in about three months. The timing changes with the scope; the order does not.",
            ],
            items: [
              {
                title: "Weeks 1 and 2: discovery",
                text: "Interviews, a defined problem and user, prioritized features. You finish with a short document with the problem, the user and the MVP list.",
              },
              {
                title: "Weeks 3 and 4: design",
                text: "Flows and screens, and a prototype you can tap through, tested with five people.",
              },
              {
                title: "Weeks 5 to 10: building the MVP",
                text: "It is built in parts and every week you review something that already works. At the end the app runs in a testing environment.",
              },
              {
                title: "Weeks 11 and 12: first users",
                text: "You release it to a small group and open a channel to hear what they say.",
              },
              {
                title: "Week 13 onward: measuring",
                text: "You look at what people use, where they get stuck and who comes back, and draw up the list of what comes next.",
              },
            ],
            closing: [
              "At the end of each phase you decide: keep going, adjust or stop. Stopping in time is also a good outcome.",
              "At first three numbers are enough: how many people sign up and complete the main action, how many come back the following week and how many recommend it or invite someone else.",
            ],
          },
          {
            heading: "The most common mistakes",
            paragraphs: ["They can all be fixed, and avoiding them from the start is cheaper."],
            items: [
              { title: "Building before validating", text: "Months of work to find out the problem didn't hurt anyone." },
              { title: "Putting everything in the first version", text: "Every extra feature delays the launch and confuses the people using it." },
              {
                title: "Copying the big apps",
                text: "What you see today is the result of years of versions. WhatsApp started out showing only your contacts' status.",
              },
              { title: "Picking technology because it is trendy", text: "What matters is what your user needs and who will maintain the app." },
              { title: "Launching without measuring", text: "If you don't know what people do inside the app, you don't know what to fix." },
            ],
            closing: [
              "If you want all of this at hand, you can get the full guide as a PDF below. And if you already have an idea, book a call and we will go over it together.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "una-tienda-que-no-pierde-pagos",
    date: "2026-10-27",
    author: LUMINTIK,
    cover: {
      src: "/projects/tata/carrito-desktop.webp",
      width: 2880,
      height: 1800,
      alt: {
        ES: "La bolsa de la tienda de Tata con los medios de pago y de envío",
        EN: "The bag in Tata's store with its payment and shipping options",
      },
    },
    tags: ["Comercio electrónico", "Pagos", "Medusa"],
    relatedCase: "tata",
    copy: {
      ES: {
        title: "Una tienda que no pierde pagos: cómo construimos la de Tata en 41 días",
        excerpt: "Tres caminos para confirmar cada pago, un candado para no crear pedidos dobles y una venta que llega al equipo por WhatsApp en el momento. Así es la tienda en línea de Tata.",
        sections: [
          {
            heading: "Vender con calma",
            paragraphs: [
              "Tata es una marca colombiana de ropa deportiva para mujer: conjuntos, tops, shorts y accesorios, con una estética tranquila y cuidada. Cuando decidió vender en línea, la meta no era solo tener una tienda bonita. Era que comprar se sintiera igual de sereno que la marca, y que ningún pago se perdiera en el camino.",
              "Partimos de una base que ya conocíamos a fondo, Medusa con un frente en Next.js, y la convertimos en la tienda de Tata: su catálogo, su diseño, sus correos y su forma de vender. Del primer commit a la primera venta real pasaron 41 días.",
            ],
          },
          {
            heading: "Todos los medios de pago, sin salir de la tienda",
            paragraphs: [
              "En Colombia cada cliente paga distinto: tarjeta, PSE, Nequi, transferencia Bancolombia, QR, DaviPlata. Integramos Wompi por su API directa, así que el pago ocurre dentro de la tienda y no en una página ajena.",
              "El servidor calcula el total y lo firma antes de cobrar. Y hay un detalle que protege a la marca: si el carrito cambió después de intentar pagar, ese pago no se marca como aprobado.",
            ],
          },
          {
            heading: "Tres caminos para cada pago",
            paragraphs: [
              "Un pago aprobado tiene que convertirse en un pedido, siempre. Por eso cada pago se confirma por tres caminos independientes: la verificación cuando el comprador vuelve del banco, el aviso firmado que manda Wompi y una revisión cada cinco minutos de los pagos aprobados en las últimas 48 horas que todavía no tienen pedido.",
              "Los tres caminos comparten un candado, así que si dos llegan al mismo tiempo, el pedido se crea una sola vez. Si uno falla, los otros dos siguen ahí. Es la diferencia entre confiar en que todo salga bien y diseñar para que salga bien aunque algo falle.",
            ],
          },
          {
            heading: "La venta llega al equipo en el momento",
            paragraphs: [
              "Cuando el pago se confirma, el cliente recibe su pedido por WhatsApp con un resumen en PDF, y también por correo. Al mismo tiempo, el equipo de Tata recibe el aviso de la venta con los productos, el total y un botón que abre el pedido en el admin.",
              "El catálogo se mantiene desde ese mismo admin: precios y fotos se actualizan sin recrear productos, y las fotos nuevas que se generan con IA a partir de la prenda real quedan en borrador hasta que alguien del equipo las aprueba.",
            ],
          },
          {
            heading: "Lo que se queda",
            paragraphs: [
              "La tienda corre con un ambiente de pruebas separado del todo, con su propia base de datos y sus llaves de pago de prueba, y cada cambio se despliega solo desde el repositorio. Así se puede seguir mejorando sin poner en riesgo lo que ya vende.",
            ],
          },
        ],
      },
      EN: {
        title: "A store that does not lose payments: how we built Tata's in 41 days",
        excerpt: "Three paths to confirm every payment, a lock so orders are never created twice and every sale reaching the team on WhatsApp the moment it happens. This is Tata's online store.",
        sections: [
          {
            heading: "Selling with calm",
            paragraphs: [
              "Tata is a Colombian women's activewear brand: sets, tops, shorts and accessories, with a calm and careful look. When it decided to sell online, the goal was not just a beautiful store. It was for buying to feel as serene as the brand, and for no payment to get lost along the way.",
              "We started from a base we already knew in depth, Medusa with a Next.js front end, and turned it into Tata's store: its catalog, its design, its emails and its way of selling. Forty one days went by from the first commit to the first real sale.",
            ],
          },
          {
            heading: "Every payment method, without leaving the store",
            paragraphs: [
              "In Colombia every customer pays differently: card, PSE, Nequi, Bancolombia transfer, QR, DaviPlata. We integrated Wompi through its direct API, so payment happens inside the store and not on someone else's page.",
              "The server computes and signs the total before charging. And one detail protects the brand: if the cart changed after the payment attempt, that payment is not marked as approved.",
            ],
          },
          {
            heading: "Three paths for every payment",
            paragraphs: [
              "An approved payment has to become an order, always. That is why every payment is confirmed through three independent paths: the check when the buyer returns from the bank, the signed notice Wompi sends and a review every five minutes of the payments approved in the last 48 hours that still have no order.",
              "The three paths share a lock, so if two arrive at the same time, the order is created only once. If one fails, the other two are still there. It is the difference between hoping everything goes well and designing it to go well even when something fails.",
            ],
          },
          {
            heading: "The sale reaches the team the moment it happens",
            paragraphs: [
              "When the payment is confirmed, the customer gets the order on WhatsApp with a PDF summary, and by email too. At the same time, Tata's team gets the sale alert with the products, the total and a button that opens the order in the admin.",
              "The catalog is kept from that same admin: prices and photos update without recreating products, and new photos generated with AI from the real garment stay as drafts until someone on the team approves them.",
            ],
          },
          {
            heading: "What stays",
            paragraphs: [
              "The store runs with a fully separate testing environment, with its own database and test payment keys, and every change is deployed only from the repository. That way it can keep improving without putting at risk what already sells.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "todas-tus-cuentas-en-una-sola-pantalla",
    date: "2026-09-21",
    author: LUMINTIK,
    cover: {
      src: "/projects/fridoom/home.webp",
      width: 2000,
      height: 1250,
      alt: {
        ES: "Página de inicio de Fridoom",
        EN: "Fridoom home page",
      },
    },
    tags: ["Finanzas personales", "Móvil", "Privacidad"],
    copy: {
      ES: {
        title: "Todas tus cuentas en una sola pantalla: qué resuelve Fridoom",
        excerpt: "El dinero de una persona vive repartido entre bancos, tarjetas, inversiones y una hoja de cálculo. Fridoom lo junta en un solo lugar, en el teléfono, sin vender tu atención.",
        sections: [
          {
            heading: "El problema no es ahorrar, es no saber",
            paragraphs: [
              "Casi nadie tiene un solo banco. Hay una cuenta de nómina, otra de ahorros, dos tarjetas, un fondo de inversión, quizá algo de cripto y, casi siempre, una hoja de cálculo que se actualiza cuando uno se acuerda. Cada pieza sabe su parte y nadie sabe el total.",
              "Ese es el punto de partida de Fridoom: organizar las finanzas personales en un solo lugar, desde cuentas bancarias hasta inversiones, para poder centralizar, organizar y monitorear el dinero sin abrir siete aplicaciones.",
            ],
          },
          {
            heading: "Empezar no cuesta",
            paragraphs: [
              "El plan gratuito permite registrar hasta tres productos, trae una plantilla base, da acceso a información en tiempo real y un perfil de usuario observador. Es suficiente para responder la primera pregunta de cualquiera: cuánto tengo y dónde está.",
              "El plan Pro abre lo demás: productos ilimitados, plantillas propias, reportes y analíticas, programación de pagos y transacciones, bolsillos de gestión y un perfil transaccional. Se paga mensual y se ve el precio antes de registrarse, sin llamadas ni cotizaciones.",
            ],
          },
          {
            heading: "Aprender mientras se usa",
            paragraphs: [
              "Fridoom no es solo una hoja de cálculo bonita. Alrededor del producto hay una comunidad de educación financiera con más de 200.000 seguidores, y el perfil de usuario se puede compartir para invertir, compartir y aprender de otros. La aplicación es el lugar donde esa educación se vuelve una decisión concreta.",
            ],
          },
          {
            heading: "Una app de dinero que no vive de la publicidad",
            paragraphs: [
              "Una aplicación que ve tus cuentas tiene que ser explícita con lo que hace con esos datos. Fridoom usa una sola cookie propia para recordar tu elección y, solo si aceptas, una medición de visitas. Nada de publicidad. En el mismo pie de página están, con su propia sección, tus datos, el uso de inteligencia artificial y cómo eliminar la cuenta.",
              "Es la clase de decisión que no se ve en una demo y se agradece a los seis meses.",
            ],
          },
          {
            heading: "En el teléfono, en la tableta y en el navegador",
            paragraphs: [
              "La aplicación se descarga en el teléfono, se ve completa en un iPad y el sitio funciona igual en el navegador. Quien revisa su presupuesto en el bus y quien lo revisa en la mesa del comedor ven lo mismo.",
              "Datos leídos en el producto en producción en septiembre de 2026.",
            ],
          },
        ],
      },
      EN: {
        title: "Every account on one screen: what Fridoom solves",
        excerpt: "A person's money lives spread across banks, cards, investments and a spreadsheet. Fridoom brings it together in one place, on the phone, without selling your attention.",
        sections: [
          {
            heading: "The problem is not saving, it is not knowing",
            paragraphs: [
              "Almost nobody has a single bank. There is a payroll account, a savings one, two cards, an investment fund, maybe some crypto and, nearly always, a spreadsheet updated whenever you remember. Every piece knows its part and nobody knows the total.",
              "That is where Fridoom starts: organizing personal finances in one place, from bank accounts to investments, so you can centralize, organize and monitor your money without opening seven apps.",
            ],
          },
          {
            heading: "Starting costs nothing",
            paragraphs: [
              "The free plan lets you register up to three products, comes with a base template, gives access to real time information and an observer profile. That is enough to answer anyone's first question: how much do I have and where is it.",
              "The Pro plan opens the rest: unlimited products, custom templates, reports and analytics, scheduled payments and transactions, management pockets and a transactional profile. It is billed monthly and the price is on the page before you sign up, with no calls and no quotes.",
            ],
          },
          {
            heading: "Learning while using it",
            paragraphs: [
              "Fridoom is not just a pretty spreadsheet. Around the product there is a financial education community with more than 200,000 followers, and the user profile can be shared so you invest, share and learn from others. The app is where that education turns into a concrete decision.",
            ],
          },
          {
            heading: "A money app that does not live on advertising",
            paragraphs: [
              "An app that sees your accounts has to be explicit about what it does with that data. Fridoom uses a single first party cookie to remember your choice and, only if you accept, a visit measurement. No advertising. In the same footer, each with its own page: your data, the use of artificial intelligence and how to delete your account.",
              "It is the kind of decision you do not see in a demo and thank six months later.",
            ],
          },
          {
            heading: "On the phone, on the tablet and in the browser",
            paragraphs: [
              "The app downloads to the phone, fills an iPad and the site works the same in the browser. Whoever checks their budget on the bus and whoever checks it at the dining table see the same thing.",
              "Read from the live product in September 2026.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "37-tiendas-en-un-solo-panel",
    date: "2026-09-22",
    author: LUMINTIK,
    cover: {
      src: "/projects/imagiq/tour/operacion/cobertura.jpg",
      width: 1512,
      height: 806,
      alt: {
        ES: "Zonas de cobertura en el panel de Imagiq",
        EN: "Coverage zones in the Imagiq admin panel",
      },
    },
    tags: [
      "Comercio electrónico",
      "Logística",
      "Operación",
    ],
    relatedCase: "imagiq",
    copy: {
      ES: {
        title: "37 tiendas en un solo panel: cómo Imagiq administra la red, las entregas y la demanda",
        excerpt: "Cuando la tienda en línea y los puntos de venta comparten un mismo inventario, el panel de administración se vuelve el centro de la operación. Un recorrido por el de Imagiq.",
        sections: [
          {
            heading: "La red completa",
            paragraphs: [
              "Imagiq, el distribuidor oficial de Samsung en Colombia, tiene 37 tiendas en 13 ciudades. Cada una aparece en el panel con su código, su dirección y su horario, junto a las órdenes de kiosko que se cobran en tienda y las recogidas pendientes de verificar. La misma lista alimenta el mapa público donde el cliente elige a dónde ir.",
            ],
          },
          {
            heading: "Zonas dibujadas a mano",
            paragraphs: [
              "Las zonas de entrega de cada ciudad se dibujan sobre el mapa, con las tiendas encima, y se pueden verificar con una dirección antes de prometerle una entrega a alguien. Es un detalle pequeño que evita la peor experiencia posible en comercio electrónico: vender lo que no se puede entregar.",
            ],
          },
          {
            heading: "La demanda que no se ve",
            paragraphs: [
              "La bodega muestra los productos agotados que los clientes siguen pidiendo, ordenados por cuántos esperan, y debajo el estado de cada guía de envío en tiempo real: en transporte, en terminal destino, entregada. Reponer lo que la gente pide, y no lo que se supone que pide, sale de esa lista.",
            ],
          },
          {
            heading: "Cada orden con su historia",
            paragraphs: [
              "Las órdenes muestran su estado y su medio de pago: datáfono en tienda, transferencia bancaria o crédito. Se filtran por estado, por pago o por cliente, y el catálogo de 587 referencias se administra desde el mismo lugar.",
              "Las cifras se leyeron en la tienda y en el panel de administración en producción, en septiembre de 2026.",
            ],
          },
        ],
      },
      EN: {
        title: "37 stores on a single panel: how Imagiq runs the network, deliveries and demand",
        excerpt: "When the online store and the points of sale share one inventory, the admin panel becomes the center of the operation. A walk through Imagiq's.",
        sections: [
          {
            heading: "The whole network",
            paragraphs: [
              "Imagiq, Samsung's official distributor in Colombia, has 37 stores in 13 cities. Each one appears in the panel with its code, address and opening hours, next to the kiosk orders paid in store and the pickups waiting to be verified. The same list feeds the public map where the customer chooses where to go.",
            ],
          },
          {
            heading: "Zones drawn by hand",
            paragraphs: [
              "Each city's delivery zones are drawn on the map, with the stores on top, and an address can be checked before promising anyone a delivery. A small detail that avoids the worst experience in e commerce: selling what cannot be delivered.",
            ],
          },
          {
            heading: "The demand you cannot see",
            paragraphs: [
              "The warehouse view lists sold out products customers keep asking for, ranked by how many are waiting, and below it the live status of every shipping label: in transit, at the destination terminal, delivered. Restocking what people ask for, rather than what they are supposed to ask for, comes out of that list.",
            ],
          },
          {
            heading: "Every order with its story",
            paragraphs: [
              "Orders show their status and payment method: in store card terminal, bank transfer or credit. They filter by status, payment or customer, and the catalog of 587 products is managed from the same place.",
              "The figures were read from the live store and admin panel in September 2026.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "un-club-de-futbol-en-el-bolsillo",
    date: "2026-09-22",
    author: LUMINTIK,
    cover: {
      src: "/projects/futtem/tour/club.jpg",
      width: 603,
      height: 1311,
      alt: {
        ES: "Pantalla de un club en la app FUTTEM",
        EN: "A club screen in the FUTTEM app",
      },
    },
    tags: [
      "Móvil",
      "Deporte",
      "Producto",
    ],
    relatedCase: "futtem",
    copy: {
      ES: {
        title: "Un club de fútbol en el bolsillo: cómo FUTTEM organiza partidas, convocatorias y entrenamiento",
        excerpt: "Convocar a un partido, saber quién va, repartir los equipos y confirmar desde el teléfono. Lo que hace la app de FUTTEM por un club amateur.",
        sections: [
          {
            heading: "Del grupo de chat a la app",
            paragraphs: [
              "Organizar un partido amateur suele vivir en un grupo de chat: quién va, quién falta, a qué hora, cuánto se paga. FUTTEM lo pone en una app: cada jugador entra a sus clubes, ve las próximas partidas y confirma su asistencia con un toque.",
            ],
          },
          {
            heading: "Convocar en un minuto",
            paragraphs: [
              "Crear una partida pide nombre, fecha, hora, ciudad, cancha, duración, tipo de juego y número de jugadores. La convocatoria sale a todo el club y cada uno recibe la notificación con la hora y la partida. Los convocados se reparten en dos equipos, con los cupos que faltan, los que están por confirmar y la lista de espera.",
            ],
          },
          {
            heading: "La cancha y el grupo",
            paragraphs: [
              "Cada partida muestra la cancha y su ubicación, cómo llegar, el grupo de WhatsApp, cuándo se lanza la convocatoria, los cupos y el costo por jugador. Y el club se administra desde el teléfono: escudo, reglas y plantilla.",
            ],
          },
          {
            heading: "Lo que no se ve",
            paragraphs: [
              "La app está publicada en App Store y Google Play, con widget y Apple Watch. Cada cambio pasa por tres ambientes (pruebas, control de calidad y producción) con trazas de extremo a extremo antes de llegar a los jugadores. Es lo que permite mejorarla cada semana sin interrumpir un solo partido.",
              "Las pantallas del caso se grabaron en el ambiente de pruebas con una cuenta de prueba, en septiembre de 2026.",
            ],
          },
        ],
      },
      EN: {
        title: "A football club in your pocket: how FUTTEM organizes matches, call ups and training",
        excerpt: "Calling a match, knowing who is coming, splitting the teams and confirming from the phone. What the FUTTEM app does for an amateur club.",
        sections: [
          {
            heading: "From the chat group to the app",
            paragraphs: [
              "Organizing an amateur match usually lives in a chat group: who is in, who is out, what time, how much. FUTTEM puts it in an app: every player opens their clubs, sees the upcoming matches and confirms with a tap.",
            ],
          },
          {
            heading: "Call a match in a minute",
            paragraphs: [
              "Creating a match asks for name, date, time, city, pitch, duration, game type and number of players. The call up goes out to the whole club and everyone gets a notification with the time and the match. The players are split into two teams, with the open spots, the ones yet to confirm and the waiting list.",
            ],
          },
          {
            heading: "The pitch and the group",
            paragraphs: [
              "Every match shows the pitch and its location, directions, the WhatsApp group, when the call up goes out, the spots and the cost per player. And the club is run from the phone: crest, rules and squad.",
            ],
          },
          {
            heading: "What you do not see",
            paragraphs: [
              "The app is live on the App Store and Google Play, with a widget and Apple Watch. Every change goes through three environments (testing, quality control and production) with end to end traces before it reaches the players. That is what lets it improve every week without interrupting a single match.",
              "The case screens were recorded on the staging environment with a test account, in September 2026.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "recorridos-de-producto-con-pantallas-reales",
    date: "2026-09-21",
    author: LUMINTIK,
    cover: {
      src: "/projects/imagiq/tour/marketing/whatsapp.jpg",
      width: 1512,
      height: 806,
      alt: {
        ES: "Creador de campañas de WhatsApp en el panel de Imagiq",
        EN: "WhatsApp campaign builder in the Imagiq admin panel",
      },
    },
    tags: [
      "Producto",
      "Documentación",
      "Privacidad",
    ],
    relatedCase: "imagiq",
    copy: {
      ES: {
        title: "Recorridos de producto con pantallas reales, sin exponer un solo dato",
        excerpt: "Cómo documentamos nuestros productos con capturas de producción: cuentas de prueba, difuminado desde el DOM y una regla simple sobre credenciales.",
        sections: [
          {
            heading: "Por qué pantallas reales",
            paragraphs: [
              "Un mockup promete; una pantalla de producción demuestra. Para los casos de este sitio grabamos cada producto tal como está hoy: el panel de Imagiq y la app de FUTTEM en un iPhone. Cada recorrido tiene paradas con cámara y cursor, como una demo guiada.",
              "El problema es que producción tiene datos de clientes. Nombres, cédulas, importes, correos. Nada de eso puede salir en una captura.",
            ],
          },
          {
            heading: "Tres reglas",
            paragraphs: [
              "Primera: cuentas de prueba siempre que existan. En FUTTEM usamos un club de pruebas; en la tienda de Imagiq compramos como invitado con datos inventados y sin llegar al pago.",
              "Segunda: cuando la pantalla mezcla datos reales, se difuminan antes de capturar, desde el DOM. Un pequeño script marca importes, columnas de cliente, correos y nombres con un filtro de desenfoque; la captura sale limpia y la interfaz intacta. Lo que se escapa se corrige en la imagen.",
              "Tercera: nadie del equipo teclea contraseñas ni crea cuentas en nombre del cliente para grabar. La sesión la abre el dueño del producto; la grabación la hace quien documenta. Y un formulario que crea usuarios no se envía, aunque los datos sean ficticios.",
            ],
          },
          {
            heading: "Lo que se encuentra por el camino",
            paragraphs: [
              "Recorrer un producto con ojos de cliente enseña más que cualquier reporte: se ve qué pantalla explica sola lo que hace, cuál necesita una frase, dónde un detalle de diseño se quedó atrás. Todo lo que encontramos en ese recorrido volvió al producto el mismo día, con su revisión y su despliegue.",
              "Documentar no es solo escribir lo que hay. Es la mejor manera que conocemos de volver a mirar un producto como lo mira quien lo usa.",
            ],
          },
        ],
      },
      EN: {
        title: "Product tours with real screens, without exposing a single record",
        excerpt: "How we document our products with production screenshots: test accounts, blurring from the DOM and one simple rule about credentials.",
        sections: [
          {
            heading: "Why real screens",
            paragraphs: [
              "A mockup promises; a production screen proves. For the cases on this site we recorded each product as it is today: Imagiq's panel and the FUTTEM app on an iPhone. Every tour has stops with a camera and a cursor, like a guided demo.",
              "The problem is that production holds customer data. Names, ID numbers, amounts, emails. None of it can appear in a capture.",
            ],
          },
          {
            heading: "Three rules",
            paragraphs: [
              "First: test accounts whenever they exist. In FUTTEM we used a test club; in Imagiq's store we bought as a guest with made up details and never reached payment.",
              "Second: when a screen mixes real data, it is blurred before capture, from the DOM. A small script marks amounts, customer columns, emails and names with a blur filter; the capture comes out clean and the interface intact. Whatever slips through is fixed on the image.",
              "Third: nobody on the team types passwords or creates accounts on the client's behalf to record. The product owner opens the session; the documenter records. And a form that creates users is not submitted, even with fictional data.",
            ],
          },
          {
            heading: "What you find along the way",
            paragraphs: [
              "Walking a product with a customer's eyes teaches more than any report: you see which screen explains itself, which one needs a sentence, where a design detail fell behind. Everything we found on that walk went back into the product the same day, reviewed and deployed.",
              "Documenting is not just writing down what exists. It is the best way we know to look at a product again the way its users do.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "campanas-por-canal-desde-un-solo-panel",
    date: "2026-09-21",
    author: LUMINTIK,
    cover: {
      src: "/projects/imagiq/tour/marketing/inweb.jpg",
      width: 1512,
      height: 806,
      alt: {
        ES: "Creador de mensajes dentro del sitio en el panel de Imagiq",
        EN: "On site message builder in the Imagiq admin panel",
      },
    },
    tags: [
      "Marketing",
      "Comercio electrónico",
      "Producto",
    ],
    relatedCase: "imagiq",
    copy: {
      ES: {
        title: "Campañas por canal desde un solo panel: correo, WhatsApp, SMS y mensajes en el sitio",
        excerpt: "Lo que un equipo de mercadeo puede hacer sin pedirle nada a desarrollo cuando el panel de la tienda trae los canales integrados.",
        sections: [
          {
            heading: "Un panel, cuatro canales",
            paragraphs: [
              "En el panel de Imagiq, el distribuidor oficial de Samsung en Colombia, las campañas de correo, WhatsApp, SMS y mensajes dentro del sitio viven en una sola lista con su alcance, aperturas y clics. Desde ese panel han salido 341.139 correos. Crear una campaña empieza por elegir el canal.",
              "Cada canal tiene su editor. El de correo es visual, por bloques, con plantillas propias de la marca. El de WhatsApp muestra el mensaje en un teléfono mientras se escribe, con producto, precio, descuento y botones de compra. El de SMS trae plantillas por categoría, variables de nombre y el conteo de caracteres y segmentos antes de enviar.",
            ],
          },
          {
            heading: "Mensajes dentro de la tienda",
            paragraphs: [
              "El canal in web muestra un pop up o un aviso sobre el sitio real, con vista previa en escritorio y móvil. Se segmenta por audiencia, ciudad, número de compras y rango de edad, y se controla la frecuencia para no repetirse.",
              "El mismo panel administra los banners de la portada, las landings con vista previa en vivo y las transmisiones en vivo: un YouTube Live con chat y cuenta regresiva dentro de una landing, con hasta 12 productos para comprar durante la transmisión.",
            ],
          },
          {
            heading: "Por qué importa",
            paragraphs: [
              "Cuando mercadeo depende de desarrollo para cada campaña, las campañas se hacen menos. Cuando el panel trae los canales y las vistas previas, se hacen más y con menos errores, porque quien escribe el mensaje lo ve como lo verá el cliente.",
              "Las cifras de este texto se leyeron del panel en producción en septiembre de 2026.",
            ],
          },
        ],
      },
      EN: {
        title: "Campaigns on every channel from a single panel: email, WhatsApp, SMS and on site messages",
        excerpt: "What a marketing team can do without asking engineering for anything when the store's panel ships with the channels built in.",
        sections: [
          {
            heading: "One panel, four channels",
            paragraphs: [
              "In the panel of Imagiq, Samsung's official distributor in Colombia, email, WhatsApp, SMS and on site campaigns live in a single list with reach, opens and clicks. 341,139 emails have gone out from that panel. Creating a campaign starts by choosing the channel.",
              "Each channel has its own editor. Email is visual, block based, with the brand's own templates. WhatsApp shows the message on a phone as it is written, with product, price, discount and buy buttons. SMS brings templates by category, name variables and the character and segment count before sending.",
            ],
          },
          {
            heading: "Messages inside the store",
            paragraphs: [
              "The on site channel shows a pop up or a notice over the real site, with desktop and mobile preview. It is segmented by audience, city, number of purchases and age range, and frequency is capped so it does not repeat.",
              "The same panel manages the home page banners, landing pages with a live preview and live streams: a YouTube Live with chat and countdown inside a landing page, with up to 12 products to buy during the stream.",
            ],
          },
          {
            heading: "Why it matters",
            paragraphs: [
              "When marketing depends on engineering for every campaign, fewer campaigns get made. When the panel ships with the channels and the previews, more get made and with fewer mistakes, because whoever writes the message sees it the way the customer will.",
              "The figures in this text were read from the live panel in September 2026.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "un-solo-inventario-para-toda-la-red",
    tags: ["Logística", "Comercio electrónico", "Algoritmos"],
    relatedCase: "imagiq",
    date: "2026-09-19",
    author: LUMINTIK,
    cover: {
      src: "/projects/samsung/home-desktop.webp",
      width: 2000,
      height: 1250,
      alt: { ES: "Tienda en línea de Samsung Colombia", EN: "Samsung Colombia online store" },
    },
    copy: {
      ES: {
        title: "Más de 30 tiendas, un solo inventario: cómo elegimos desde dónde enviar cada pedido",
        excerpt:
          "El distribuidor oficial de Samsung en Colombia tenía el stock disperso entre sus puntos de venta. Un algoritmo lo convirtió en una sola red con entregas en máximo 24 horas.",
        sections: [
          {
            heading: "El problema",
            paragraphs: [
              "Imagiq, distribuidor oficial de Samsung en Colombia, tiene más de 30 puntos de venta. Cada uno manejaba su inventario por separado: lo que se agotaba en una ciudad sobraba en otra, y un pedido en línea podía quedarse sin stock aunque el producto existiera a unas cuadras del cliente.",
            ],
          },
          {
            heading: "Lo que construimos",
            paragraphs: [
              "Construimos un algoritmo que, para cada pedido, cruza el stock de todas las tiendas con la distancia real hasta el cliente. Con esa información elige la tienda óptima y genera la guía de envío, sin que nadie tenga que decidirlo a mano.",
              "La distancia no es la del mapa en línea recta sino la real, calculada con la API de Google Distance Matrix. La tienda en línea corre en Next.js y el back en NestJS con PostgreSQL y Redis.",
            ],
          },
          {
            heading: "El resultado",
            paragraphs: [
              "Toda la red trabaja como un solo inventario, con entregas en máximo 24 horas. Un producto está disponible mientras exista en cualquier tienda, y sale desde la que puede llegar antes.",
            ],
          },
        ],
      },
      EN: {
        title: "More than 30 stores, one inventory: how we choose where each order ships from",
        excerpt:
          "Samsung's official distributor in Colombia had its stock scattered across points of sale. An algorithm turned them into one network with deliveries in 24 hours at most.",
        sections: [
          {
            heading: "The problem",
            paragraphs: [
              "Imagiq, Samsung's official distributor in Colombia, has more than 30 points of sale. Each one managed its inventory separately: what ran out in one city was left over in another, and an online order could show as out of stock even though the product sat a few blocks from the customer.",
            ],
          },
          {
            heading: "What we built",
            paragraphs: [
              "We built an algorithm that, for every order, matches the stock of every store against the real distance to the customer. With that it picks the best store and generates the shipping label, with nobody deciding by hand.",
              "The distance is not a straight line on a map but the real one, from the Google Distance Matrix API. The storefront runs on Next.js and the back end on NestJS with PostgreSQL and Redis.",
            ],
          },
          {
            heading: "The result",
            paragraphs: [
              "The whole network works as a single inventory, with deliveries in 24 hours at most. A product is available as long as it exists in any store, and ships from the one that can get there first.",
            ],
          },
        ],
      },
    },
  },
];

export function findPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
