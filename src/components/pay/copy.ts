import type { Locale } from "@/lib/locale";
import type { AttemptStatus, Method } from "@/lib/pagos/types";

/**
 * Textos de la página de pago. Viven aparte de messages.ts porque esta página
 * no comparte nada con el resto del sitio y así no engorda su paquete.
 * Sin rayas en ningún texto.
 */
const ES = {
  title: "Pago",
  payTo: "Pago a Lumintik",
  for: "Para",
  reference: "Referencia",
  expires: "Vence",
  invoice: "Factura",
  download: "Descargar",
  sheet: {
    total: "Total a pagar",
    subtotal: "Subtotal",
    tax: "IVA",
    withholding: "Menos retenciones",
    details: "Ver detalle",
    hide: "Ocultar detalle",
    pick: "Elige un medio de pago",
    continueWith: "Continuar con",
  },
  secure: "Conexión cifrada. Los datos de tu tarjeta van directo a ePayco; Lumintik nunca los ve.",
  secureNoCard: "Conexión cifrada. El pago lo procesa ePayco; Lumintik nunca ve tus datos bancarios.",
  secureDirect: "Pagas directo a la cuenta de Lumintik desde tu banco. En cuanto el dinero llega, te enviamos el comprobante con la factura.",
  testMode: "Modo de prueba: no se cobra dinero real.",
  chooseMethod: "Elige cómo pagar",
  back: "Cambiar medio",
  previous: "Atrás",
  steps: ["Resumen", "Medio de pago", "Tus datos"],
  review: "Elegir cómo pagar",
  invoiceCard: { title: "Factura", action: "Descargar PDF", preview: "Vista previa de la factura" },
  certificateCard: { title: "Certificado bancario", action: "Descargar PDF", preview: "Vista previa del certificado" },
  photo: "Lo que pagas",
  /** "A nuestra cuenta bancaria Davivienda". */
  transferTo: (bank: string) => (bank ? `A nuestra cuenta bancaria ${bank}` : "A nuestra cuenta bancaria"),
  unavailable: {
    tope: (method: string, limit: string) => `${method} permite hasta ${limit} por pago y este cobro lo supera.`,
    minimo: (_method: string, limit: string) => `Disponible para pagos desde ${limit}. Este cobro es menor.`,
    moneda: () => "No disponible para pagos en dólares.",
    no_configurado: () => "No disponible por ahora.",
  },
  pci: "ePayco tiene certificación PCI DSS",
  enterHint: "o presiona Enter",
  methods: {
    tarjeta: { name: "Tarjeta", hint: "Crédito o débito" },
    pse: { name: "PSE", hint: "Débito desde tu cuenta, en la página de tu banco" },
    breb: { name: "BreB", hint: "Transferencia inmediata con llave, desde la app de tu banco" },
    transferencia: { name: "Transferencia", hint: "A nuestra cuenta bancaria" },
    efectivo: { name: "Efectivo", hint: "Con un código en un punto de pago" },
    daviplata: { name: "Daviplata", hint: "Con un código que llega a tu celular" },
  } satisfies Record<Method, { name: string; hint: string }>,
  payer: {
    heading: "Datos de quien paga",
    name: "Nombre",
    lastName: "Apellido",
    company: "Razón social",
    email: "Correo",
    phone: "Celular",
    docType: "Documento",
    docNumber: "Número",
  },
  card: {
    holder: "Nombre como aparece en la tarjeta",
    number: "Número de tarjeta",
    expiry: "Vence (MM/AA)",
    cvc: "CVC",
    installments: "Cuotas",
    pay: "Pagar",
  },
  pse: {
    bank: "Banco",
    chooseBank: "Elige tu banco",
    personType: "Tipo de persona",
    natural: "Natural",
    juridica: "Jurídica",
    go: "Continuar al banco",
    note: "Vas a la página de tu banco a autorizar el débito y vuelves aquí para ver el resultado.",
  },
  cash: {
    where: "Dónde vas a pagar",
    go: "Generar código",
    code: "Código de pago",
    agreement: "Convenio",
    until: "Paga antes de",
    note: "Presenta el convenio y el código en el punto. Esta página se actualiza sola cuando el pago llegue.",
  },
  daviplata: {
    go: "Enviar código a mi celular",
    otp: "Código de Daviplata",
    confirm: "Confirmar pago",
    note: "Te llegó un código por mensaje. Escríbelo aquí para autorizar el pago.",
  },
  breb: {
    key: "Llave",
    holder: "A nombre de",
    amount: "Monto exacto",
    steps: [
      "Abre la app de tu banco y elige enviar con BreB.",
      "Pega la llave y envía el monto exacto, sin redondear. Con ese monto identificamos tu pago.",
      "Cuando tu banco confirme el envío, toca “Ya pagué”. Esta página también se actualiza sola apenas llegue el dinero.",
    ],
    limit: "Si tu banco no te deja enviar este monto por BreB, elige otro medio de pago.",
    slowTitle: "¿Ya enviaste el dinero y no se confirma?",
    slowBody: (amount: string) =>
      `Revisa en tu banco que hayas enviado exactamente ${amount}. Si el monto fue distinto, toca “Ya pagué” y lo confirmamos a mano.`,
    done: "Ya pagué",
  },
  transfer: {
    bank: "Banco",
    type: "Tipo de cuenta",
    number: "Número de cuenta",
    holder: "Titular",
    holderId: "Identificación",
    routing: "Routing",
    swift: "SWIFT",
    address: "Dirección del banco",
    note: "Transfiere el monto exacto y escribe la referencia en el concepto.",
    done: "Ya transferí",
  },
  declare: {
    heading: "Cuéntanos que ya pagaste",
    name: "Nombre de quien pagó",
    email: "Correo para la confirmación",
    note: "Banco u observación (opcional)",
    proof: "Adjuntar comprobante",
    proofHint: "Foto o PDF de hasta 2,5 MB. Con él confirmamos tu pago más rápido.",
    proofTooBig: "El comprobante pesa más de 2,5 MB.",
    proofChange: "Cambiar",
    send: "Avisar el pago",
  },
  copy: "Copiar",
  copied: "Copiado",
  status: {
    paid: "Pago confirmado",
    paidBody: "Recibimos tu pago. Gracias.",
    processing: "Procesando",
    review: "Pago en revisión",
    reviewBody: "Avisaste el pago. Lo confirmamos apenas lo veamos en la cuenta y te escribimos.",
    pending: "Esperando confirmación",
    pendingBody: "El banco todavía no confirma. Esta página se actualiza sola.",
    rejected: "Pago no aprobado",
    rejectedBody: "No se completó el pago. Puedes intentar de nuevo o elegir otro medio.",
    retry: "Intentar de nuevo",
    cancelled: "Este link fue anulado",
    cancelledBody: "Si crees que es un error, escríbenos.",
    expired: "Este link venció",
    expiredBody: "Pídenos uno nuevo y te lo enviamos de inmediato.",
    receipt: "Comprobante",
    method: "Medio",
    date: "Fecha",
  },
  waiting: {
    card: {
      title: "Tu pago está en revisión",
      body: "ePayco, la plataforma que procesa los pagos con tarjeta, está haciendo una revisión de seguridad de rutina. No es un error ni un problema con tu tarjeta.",
      sent: "Pago enviado a ePayco",
      check: "Revisión de seguridad",
      dontRetryBody: "Este pago ya está en proceso. Un segundo intento podría generar un cobro doble.",
      stages: [
        "Suele resolverse en pocos minutos. Esta página se actualiza sola.",
        "Sigue en curso y es normal que tome unos minutos más. Puedes esperar aquí o cerrar esta página.",
        "Está tomando más de lo habitual, pero sigue en curso. No necesitas quedarte: te escribimos apenas se resuelva.",
      ],
    },
    bank: {
      title: "Esperando a tu banco",
      body: "Tu banco todavía no nos confirma el pago. Pasa a veces y no significa que algo haya fallado.",
      sent: "Pago iniciado en tu banco",
      check: "Confirmación de tu banco",
      dontRetryBody: "Este pago ya está en proceso. Un segundo intento podría generar un cobro doble.",
      stages: [
        "Suele resolverse en pocos minutos. Esta página se actualiza sola.",
        "Sigue en curso y es normal que tome unos minutos más. Puedes esperar aquí o cerrar esta página.",
        "Está tomando más de lo habitual, pero sigue en curso. No necesitas quedarte: te escribimos apenas se resuelva.",
      ],
    },
    breb: {
      title: "Confirmando tu pago por BreB",
      body: "Gracias por avisar. Estamos esperando la confirmación de que el dinero llegó, que con BreB suele ser inmediata.",
      sent: "Aviso recibido",
      check: "Llegada del dinero",
      dontRetryBody: "Si tu banco ya mostró el envío como exitoso, el dinero va en camino. Un segundo envío sería un pago doble.",
      stages: [
        "Con BreB el dinero suele llegar en segundos. Esta página se actualiza sola.",
        "Sigue en curso. Si tu banco mostró el envío como exitoso, puedes cerrar esta página: te escribimos apenas lo confirmemos.",
        "Está tomando más de lo habitual. Lo revisamos a mano con tu aviso y te escribimos apenas lo confirmemos.",
      ],
    },
    receipt: "Comprobante a tu correo",
    dontRetry: "No intentes pagar de nuevo",
    since: (elapsed: string) => `En curso desde hace ${elapsed}`,
    checking: "Consultando el estado",
    lastCheck: (seconds: number) =>
      seconds < 2 ? "Consultamos el estado hace un momento" : `Consultamos el estado hace ${seconds} s`,
    close:
      "Puedes cerrar esta página. Cuando se apruebe te enviamos el comprobante al correo que escribiste, y este mismo link mostrará el pago confirmado.",
    help: "¿Dudas? Escríbenos a",
  },
  sequence: ["Conectando", "Autorizando", "Confirmando"],
  flow: {
    continue: "Continuar",
    edit: "Editar",
    confirmTitle: "Revisa y confirma",
    confirmNote: "Revisa que todo esté bien antes de pagar. Puedes editar cualquier sección.",
    choose: "Elige una opción",
    search: "Buscar",
    close: "Cerrar",
    dv: "DV",
    country: "País",
    sections: { method: "Medio de pago", data: "Datos del pago", payer: "Quién paga", report: "Tu aviso" },
    steps: {
      summary: "Resumen",
      method: "Medio de pago",
      tarjeta: "Tu tarjeta",
      pse: "Tu banco",
      efectivo: "Punto de pago",
      account: "Datos para pagar",
      payer: "Tus datos",
      report: "Tu aviso",
      confirm: "Confirmar",
      otp: "Código",
    },
    installmentsShort: (n: number) => (n === 1 ? "1 cuota" : `${n} cuotas`),
    cardEnding: (last4: string) => `Terminada en ${last4}`,
    proofAttached: "Comprobante adjunto",
    noProof: "Sin comprobante",
  },
  errors: {
    generic: "No fue posible procesar el pago. Intenta de nuevo en unos minutos.",
    card: "Revisa los datos de la tarjeta.",
    required: "Completa los campos marcados.",
    threeDs: "No se pudo verificar la tarjeta con tu banco. Intenta de nuevo o usa otro medio.",
    minimum: "Este medio no acepta un monto tan bajo. Elige otro, como BreB o transferencia.",
    cardWithReason: (reason: string) =>
      `No pudimos procesar la tarjeta: ${reason}. Revisa los datos o intenta con otra tarjeta.`,
    cardRestricted:
      "Tu banco tiene esta tarjeta restringida para pagos en línea. Habilítala en la app de tu banco o intenta con otra tarjeta.",
    risk: "Por seguridad, esta tarjeta no fue aprobada. No se hizo ningún cobro. Intenta con una tarjeta de otro banco o paga por transferencia.",
    docType: "Elige un tipo de documento de la lista y revisa el número.",
    invalidData: "Revisa tus datos: nombre, correo, celular y documento.",
  },
  contact: "¿Dudas? Escríbenos a",
};

type Copy = typeof ES;

const EN: Copy = {
  title: "Payment",
  payTo: "Payment to Lumintik",
  for: "For",
  reference: "Reference",
  expires: "Due",
  invoice: "Invoice",
  download: "Download",
  sheet: {
    total: "Total due",
    subtotal: "Subtotal",
    tax: "VAT",
    withholding: "Less withholdings",
    details: "See breakdown",
    hide: "Hide breakdown",
    pick: "Choose a payment method",
    continueWith: "Continue with",
  },
  secure: "Encrypted connection. Your card details go straight to ePayco; Lumintik never sees them.",
  secureNoCard: "Encrypted connection. ePayco processes the payment; Lumintik never sees your bank details.",
  secureDirect: "You pay straight into Lumintik's account from your bank. As soon as the money arrives, we send you the receipt with the invoice.",
  testMode: "Test mode: no real money is charged.",
  chooseMethod: "Choose how to pay",
  back: "Change method",
  previous: "Back",
  steps: ["Summary", "Payment method", "Your details"],
  review: "Choose how to pay",
  invoiceCard: { title: "Invoice", action: "Download PDF", preview: "Invoice preview" },
  certificateCard: { title: "Bank certificate", action: "Download PDF", preview: "Certificate preview" },
  photo: "What you are paying for",
  transferTo: (bank: string) => (bank ? `To our ${bank} bank account` : "To our bank account"),
  unavailable: {
    tope: (method: string, limit: string) => `${method} allows up to ${limit} per payment and this one is higher.`,
    minimo: (_method: string, limit: string) => `Available for payments from ${limit}. This one is lower.`,
    moneda: () => "Not available for payments in dollars.",
    no_configurado: () => "Not available right now.",
  },
  pci: "ePayco is PCI DSS certified",
  enterHint: "or press Enter",
  methods: {
    tarjeta: { name: "Card", hint: "Credit or debit" },
    pse: { name: "PSE", hint: "Debit from your Colombian bank account" },
    breb: { name: "BreB", hint: "Instant transfer with a key, from your bank app" },
    transferencia: { name: "Bank transfer", hint: "To our bank account" },
    efectivo: { name: "Cash", hint: "With a code at a payment point" },
    daviplata: { name: "Daviplata", hint: "With a code sent to your phone" },
  },
  payer: {
    heading: "Payer details",
    name: "First name",
    lastName: "Last name",
    company: "Company name",
    email: "Email",
    phone: "Phone",
    docType: "ID type",
    docNumber: "ID number",
  },
  card: {
    holder: "Name as it appears on the card",
    number: "Card number",
    expiry: "Expiry (MM/YY)",
    cvc: "CVC",
    installments: "Installments",
    pay: "Pay",
  },
  pse: {
    bank: "Bank",
    chooseBank: "Choose your bank",
    personType: "Person type",
    natural: "Individual",
    juridica: "Company",
    go: "Continue to your bank",
    note: "You will authorize the debit on your bank's site and come back here for the result.",
  },
  cash: {
    where: "Where you will pay",
    go: "Get payment code",
    code: "Payment code",
    agreement: "Agreement",
    until: "Pay before",
    note: "Show the agreement and the code at the counter. This page updates on its own once the payment arrives.",
  },
  daviplata: {
    go: "Send code to my phone",
    otp: "Daviplata code",
    confirm: "Confirm payment",
    note: "You received a code by text message. Enter it here to authorize the payment.",
  },
  breb: {
    key: "Key",
    holder: "Account holder",
    amount: "Exact amount",
    steps: [
      "Open your bank app and choose to send with BreB.",
      "Paste the key and send the exact amount, without rounding. That amount is how we identify your payment.",
      "Once your bank confirms the transfer, tap “I have paid”. This page also updates on its own as soon as the money arrives.",
    ],
    limit: "If your bank does not let you send this amount through BreB, choose another payment method.",
    slowTitle: "Already sent the money and it is not confirmed?",
    slowBody: (amount: string) =>
      `Check in your bank that you sent exactly ${amount}. If the amount was different, tap “I have paid” and we will confirm it by hand.`,
    done: "I have paid",
  },
  transfer: {
    bank: "Bank",
    type: "Account type",
    number: "Account number",
    holder: "Account holder",
    holderId: "Tax ID",
    routing: "Routing",
    swift: "SWIFT",
    address: "Bank address",
    note: "Send the exact amount and include the reference in the memo.",
    done: "I have transferred",
  },
  declare: {
    heading: "Let us know you paid",
    name: "Payer name",
    email: "Email for the confirmation",
    note: "Bank or note (optional)",
    proof: "Attach receipt",
    proofHint: "Photo or PDF up to 2.5 MB. It helps us confirm your payment faster.",
    proofTooBig: "The receipt is larger than 2.5 MB.",
    proofChange: "Change",
    send: "Report payment",
  },
  copy: "Copy",
  copied: "Copied",
  status: {
    paid: "Payment confirmed",
    paidBody: "We received your payment. Thank you.",
    processing: "Processing",
    review: "Payment under review",
    reviewBody: "You reported the payment. We confirm it as soon as it shows in the account and email you.",
    pending: "Awaiting confirmation",
    pendingBody: "The bank has not confirmed yet. This page updates on its own.",
    rejected: "Payment not approved",
    rejectedBody: "The payment did not go through. Try again or choose another method.",
    retry: "Try again",
    cancelled: "This link was cancelled",
    cancelledBody: "If you think this is a mistake, write to us.",
    expired: "This link has expired",
    expiredBody: "Ask us for a new one and we will send it right away.",
    receipt: "Receipt",
    method: "Method",
    date: "Date",
  },
  waiting: {
    card: {
      title: "Your payment is under review",
      body: "ePayco, the platform that processes card payments, is running a routine security review. It is not an error or a problem with your card.",
      sent: "Payment sent to ePayco",
      check: "Security review",
      dontRetryBody: "This payment is already in progress. A second attempt could charge you twice.",
      stages: [
        "It usually clears in a few minutes. This page updates on its own.",
        "Still in progress, and it is normal for it to take a few more minutes. You can wait here or close this page.",
        "It is taking longer than usual, but it is still in progress. You do not need to stay: we will email you as soon as it clears.",
      ],
    },
    bank: {
      title: "Waiting for your bank",
      body: "Your bank has not confirmed the payment yet. This happens sometimes and does not mean anything went wrong.",
      sent: "Payment started at your bank",
      check: "Confirmation from your bank",
      dontRetryBody: "This payment is already in progress. A second attempt could charge you twice.",
      stages: [
        "It usually clears in a few minutes. This page updates on its own.",
        "Still in progress, and it is normal for it to take a few more minutes. You can wait here or close this page.",
        "It is taking longer than usual, but it is still in progress. You do not need to stay: we will email you as soon as it clears.",
      ],
    },
    breb: {
      title: "Confirming your BreB payment",
      body: "Thanks for letting us know. We are waiting for confirmation that the money arrived, which with BreB is usually immediate.",
      sent: "Notice received",
      check: "Money arriving",
      dontRetryBody: "If your bank already showed the transfer as successful, the money is on its way. Sending it again would be a double payment.",
      stages: [
        "With BreB the money usually arrives in seconds. This page updates on its own.",
        "Still in progress. If your bank showed the transfer as successful, you can close this page: we will email you as soon as we confirm it.",
        "It is taking longer than usual. We will check it by hand with your notice and email you as soon as we confirm it.",
      ],
    },
    receipt: "Receipt to your email",
    dontRetry: "Do not pay again",
    since: (elapsed: string) => `In progress for ${elapsed}`,
    checking: "Checking the status",
    lastCheck: (seconds: number) =>
      seconds < 2 ? "We checked the status a moment ago" : `We checked the status ${seconds} s ago`,
    close:
      "You can close this page. Once it is approved we will send the receipt to the email you entered, and this same link will show the payment as confirmed.",
    help: "Questions? Write to",
  },
  sequence: ["Connecting", "Authorizing", "Confirming"],
  flow: {
    continue: "Continue",
    edit: "Edit",
    confirmTitle: "Review and confirm",
    confirmNote: "Check everything before you pay. You can edit any section.",
    choose: "Choose an option",
    search: "Search",
    close: "Close",
    dv: "Check digit",
    country: "Country",
    sections: { method: "Payment method", data: "Payment details", payer: "Payer", report: "Your report" },
    steps: {
      summary: "Summary",
      method: "Payment method",
      tarjeta: "Your card",
      pse: "Your bank",
      efectivo: "Payment point",
      account: "How to pay",
      payer: "Your details",
      report: "Your report",
      confirm: "Confirm",
      otp: "Code",
    },
    installmentsShort: (n: number) => (n === 1 ? "1 installment" : `${n} installments`),
    cardEnding: (last4: string) => `Ending in ${last4}`,
    proofAttached: "Receipt attached",
    noProof: "No receipt",
  },
  errors: {
    generic: "We could not process the payment. Please try again in a few minutes.",
    card: "Check your card details.",
    required: "Fill in the highlighted fields.",
    threeDs: "Your bank could not verify the card. Try again or use another method.",
    minimum: "This method does not accept such a small amount. Choose another one, like BreB or bank transfer.",
    cardWithReason: (reason: string) =>
      `We could not process the card: ${reason}. Check the details or try another card.`,
    cardRestricted:
      "Your bank has restricted this card for online payments. Enable it in your bank's app or try another card.",
    risk: "For security reasons this card was not approved. You were not charged. Try a card from another bank or pay by bank transfer.",
    docType: "Choose an ID type from the list and check the number.",
    invalidData: "Check your details: name, email, phone and ID.",
  },
  contact: "Questions? Write to",
};

export const PAY_COPY: Record<Locale, Copy> = { ES, EN };
export type PayCopy = Copy;

export function attemptTone(status: AttemptStatus): "ok" | "wait" | "fail" {
  if (status === "aprobado") return "ok";
  if (status === "rechazado" || status === "abandonado") return "fail";
  return "wait";
}

export function formatMoney(amount: string, currency: "COP" | "USD", locale: Locale): string {
  const value = Number(amount);
  if (currency === "COP") {
    return `$${value.toLocaleString("es-CO", { maximumFractionDigits: 0 })}`;
  }
  return `US$${value.toLocaleString(locale === "ES" ? "es-CO" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(iso: string | null, locale: Locale, withTime = false): string {
  if (!iso) return "";
  return new Date(iso).toLocaleString(locale === "ES" ? "es-CO" : "en-US", {
    timeZone: "America/Bogota",
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}

/**
 * Traduce lo que responde el servidor o ePayco a un texto claro para quien paga,
 * en su idioma. Lo que no se reconoce se muestra tal cual.
 */
export function friendlyError(message: string, t: Copy): string {
  if (!message) return message;
  if (/monto\s+m[ií]nimo/i.test(message)) return t.errors.minimum;
  if (/control\s+de\s+riesgo|econtrol|edata|antifraude/i.test(message)) return t.errors.risk;
  if (/restringid/i.test(message)) return t.errors.cardRestricted;
  if (/tipo de documento/i.test(message)) return t.errors.docType;
  if (/inv[aá]lid|obligatori/i.test(message)) return t.errors.invalidData;
  return message;
}
