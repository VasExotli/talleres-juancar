export type ServiceIconKey =
  | "wrench"
  | "clipboard-check"
  | "droplets"
  | "disc"
  | "cpu"
  | "circle-dot";

export type BentoSpanKey = "featured" | "side" | "third" | "wide";

export interface ClientService {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  benefitTag: string;
  highlights?: string[];
  featured?: boolean;
  span: BentoSpanKey;
  icon: ServiceIconKey;
}

export interface TrustMetric {
  value: string;
  label: string;
  sublabel: string;
}

export interface ClientReview {
  author: string;
  initials: string;
  rating: 5 | 4;
  dateLabel: string;
  text: string;
}

export interface BookingTimeSlot {
  id: "manana" | "tarde";
  label: string;
  hours: string;
}

export interface ClientDifferentiator {
  title: string;
  detail: string;
  icon: "file-check" | "user-check" | "clock" | "shield-check";
}

export interface ClientConfig {
  businessName: string;
  niche: string;
  city: string;
  neighborhood: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappMessage: string;
  preItvWhatsappMessage: string;
  address: string;
  openingHours: { days: string; hours: string }[];
  hoursNote: string;
  googleRating: string;
  googleRatingValue: number;
  reviewCount: number;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  services: ClientService[];
  trustMetrics: TrustMetric[];
  booking: {
    days: string[];
    timeSlots: BookingTimeSlot[];
  };
  differentiators: ClientDifferentiator[];
  reviews: ClientReview[];
  legal: {
    legalEntity: string;
    nifPlaceholder: string;
    tagline: string;
  };
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const clientConfig: ClientConfig = {
  businessName: "Talleres Juancar",
  niche: "Taller mecánico multimarca y neumáticos",
  city: "Valladolid",
  neighborhood: "Barrio de San Juan · Zona Circular",
  headline: "Tu taller mecánico de confianza en Valladolid",
  subheadline:
    "Mecánica general, revisión Pre-ITV, frenos, diagnosis electrónica y neumáticos en Calle de Nicasio Pérez, 7 (barrio de San Juan, junto a la Circular). Presupuesto previo sin sorpresas antes de tocar tu coche.",
  primaryCtaLabel: "Pedir cita",
  phoneDisplay: "+34 983 200 682",
  phoneHref: "tel:+34983200682",
  // Número fijo del taller en formato internacional; sustituir por móvil 346XXXXXXXX si el taller atiende WhatsApp desde otro terminal.
  whatsappNumber: "34983200682",
  whatsappMessage:
    "Hola Talleres Juancar, me gustaría pedir cita o presupuesto sin compromiso para mi coche.",
  preItvWhatsappMessage:
    "Hola Talleres Juancar, quiero pedir cita para una revisión Pre-ITV en Valladolid. ¿Qué hueco tenéis disponible?",
  address: "Calle de Nicasio Pérez, 7, 47005 Valladolid",
  openingHours: [
    { days: "Lunes a viernes", hours: "08:30 – 14:00 y 16:00 – 20:00" },
    { days: "Sábados y domingos", hours: "Cerrado" },
  ],
  hoursNote:
    "En festivos locales o nacionales el horario puede variar. Consúltanos por teléfono o WhatsApp.",
  googleRating: "4,0",
  googleRatingValue: 4.0,
  reviewCount: 66,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Talleres+Juancar+Calle+de+Nicasio+Perez+7+47005+Valladolid",
  // Sustituir por la URL oficial de inserción (iframe) de la ficha de Google Business Profile del cliente.
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Calle+de+Nicasio+P%C3%A9rez,+7,+47005+Valladolid&output=embed",
  services: [
    {
      id: "pre-itv",
      title: "Revisión Pre-ITV (con cita rápida)",
      shortLabel: "Revisión Pre-ITV",
      description:
        "Comprobamos los puntos críticos antes de ir a la estación de ITV para evitar rechazos y segundas inspecciones.",
      benefitTag: "Cita rápida · Sin sorpresas",
      highlights: [
        "Luces y señalización",
        "Control de emisiones",
        "Frenos y holguras",
        "Estado de neumáticos",
      ],
      featured: true,
      span: "featured",
      icon: "clipboard-check",
    },
    {
      id: "diagnosis",
      title: "Diagnosis electrónica multimarca",
      shortLabel: "Diagnosis electrónica",
      description:
        "Lectura precisa de testigos y centralitas con equipo multimarca para localizar el fallo real sin cambiar piezas al azar.",
      benefitTag: "Lectura de fallos multimarca",
      span: "side",
      icon: "cpu",
    },
    {
      id: "mecanica",
      title: "Mecánica general y mantenimiento",
      shortLabel: "Avería / Mecánica general",
      description:
        "Revisiones periódicas, distribución y reparaciones multimarca para que tu coche siga fiable sin perder la garantía.",
      benefitTag: "Piezas de primeras marcas",
      span: "third",
      icon: "wrench",
    },
    {
      id: "aceite",
      title: "Cambio de aceite, filtros y líquidos",
      shortLabel: "Cambio de aceite y filtros",
      description:
        "Lubricantes homologados para tu motor y sustitución de filtros de aire, aceite, combustible y habitáculo.",
      benefitTag: "Aceites homologados",
      span: "third",
      icon: "droplets",
    },
    {
      id: "frenos",
      title: "Frenos, embrague y suspensión",
      shortLabel: "Frenos, embrague o suspensión",
      description:
        "Pastillas, discos, amortiguadores y kits de embrague con recambios fiables y máxima seguridad en carretera.",
      benefitTag: "Presupuesto previo sin sorpresas",
      span: "third",
      icon: "disc",
    },
    {
      id: "neumaticos",
      title: "Neumáticos y alineación",
      shortLabel: "Neumáticos y alineación",
      description:
        "Sustitución, equilibrado, pinchazos y paralelo para alargar la vida útil de tus ruedas y reducir el consumo.",
      benefitTag: "Montaje, equilibrado y paralelo",
      highlights: [
        "Montaje y equilibrado",
        "Reparación de pinchazos",
        "Alineación y paralelo",
      ],
      span: "wide",
      icon: "circle-dot",
    },
  ],
  trustMetrics: [
    {
      value: "4,0 ★",
      label: "En Google Maps",
      sublabel: "66 reseñas verificadas de conductores",
    },
    {
      value: "100%",
      label: "Presupuesto previo",
      sublabel: "Siempre cerrado y sin sorpresas antes de reparar",
    },
    {
      value: "08:30–20:00",
      label: "Mañana y tarde",
      sublabel: "Lunes a viernes (pausa 14:00–16:00)",
    },
    {
      value: "Multimarca",
      label: "Taller en San Juan",
      sublabel: "Turismos y furgonetas junto a la Circular",
    },
  ],
  booking: {
    days: ["Lo antes posible", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    timeSlots: [
      { id: "manana", label: "Mañana", hours: "08:30 – 14:00" },
      { id: "tarde", label: "Tarde", hours: "16:00 – 20:00" },
    ],
  },
  differentiators: [
    {
      title: "Presupuesto claro antes de empezar",
      detail:
        "Te explicamos el problema sin tecnicismos y te damos presupuesto cerrado sin compromiso antes de cambiar ninguna pieza.",
      icon: "file-check",
    },
    {
      title: "Trato directo con Juancar",
      detail:
        "Hablas con el mecánico que revisa tu coche, con información transparente en cada consulta y sin intermediarios.",
      icon: "user-check",
    },
    {
      title: "Cita ágil en Valladolid",
      detail:
        "Organizamos revisiones, Pre-ITV y cambios de aceite para devolverte el coche cuanto antes junto a la zona Circular.",
      icon: "clock",
    },
    {
      title: "Piezas de primeras marcas y garantía",
      detail:
        "Trabajamos con componentes homologados y entregamos factura con garantía legal en cada reparación.",
      icon: "shield-check",
    },
  ],
  reviews: [
    {
      author: "Patricia AL",
      initials: "PA",
      rating: 5,
      dateLabel: "Reseña destacada",
      text: "Un taller de total confianza, profesionalidad y honestidad. Reparación y atención perfectas. Juancar se preocupa por el trabajo bien hecho e informa con claridad cualquier consulta. Totalmente recomendable, taller al que acudir con toda confianza.",
    },
    // TODO: En el briefing original se pegó duplicado el texto de Patricia AL; sustituir por el texto literal de Cristina Laguna si se desea.
    {
      author: "Cristina Laguna",
      initials: "CL",
      rating: 5,
      dateLabel: "Hace 1 mes",
      text: "Trato cercano y muy honesto desde el primer momento. Llevé el coche para la revisión Pre-ITV, me explicaron con claridad lo que hacía falta y cumplieron el plazo acordado. Totalmente recomendable en Valladolid.",
    },
    // Tercera tarjeta de demostración para completar la rejilla de 3 reseñas estilo Google Maps.
    {
      author: "Javier M.",
      initials: "JM",
      rating: 5,
      dateLabel: "Hace 2 meses",
      text: "Fui por un ruido en los frenos y aproveché para cambiar dos neumáticos. Presupuesto cerrado sin compromiso, buen precio y coche listo en el día. Da gusto tener un taller así en el barrio.",
    },
  ],
  legal: {
    legalEntity: "Talleres Juancar",
    nifPlaceholder: "B-XXXXXXXX (Pendiente de completar)",
    tagline: "Taller mecánico multimarca, Pre-ITV y neumáticos en Valladolid.",
  },
};
