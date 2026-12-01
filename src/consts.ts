/**
 * Datos del sitio. La fuente de verdad de estos datos es PRODUCT.md: si algo
 * cambia, se actualiza primero ahí y después acá.
 */
export const SITE = {
  // Dominio canónico sin www. En Vercel, www.drafernandez.com.ar redirige
  // con 308 a esta URL.
  url: "https://drafernandez.com.ar",
  name: "Dra. Pamela J. Fernandez",
  legalName: "Pamela Judith Fernandez",
  specialty: "Cirugía General, Bariátrica y Percutánea",
  defaultTitle:
    "Cirujana general y bariátrica en Nordelta, Tigre | Dra. Pamela J. Fernandez",
  defaultDescription:
    "Dra. Pamela J. Fernandez, cirujana general, bariátrica y percutánea (MN 167712). Consultorio en Sanatorio Las Lomas Nordelta, Tigre, y teleconsulta. Turnos por WhatsApp.",
  locale: "es_AR",
  themeColor: "#f2ede9",
} as const;

/**
 * Canales de contacto.
 *
 * Los turnos se piden solo por WhatsApp. No hay email: las casillas del
 * dominio quedaron sin uso (no hay MX) y publicar una dirección haría rebotar
 * los mensajes. El número se mantiene en `phone` porque es el mismo de
 * WhatsApp y alimenta el JSON-LD.
 */
export const CONTACT = {
  phone: "+5491128808666",
  phoneDisplay: "11 2880-8666",
  whatsapp: "5491128808666",
} as const;

export const CREDENTIALS = {
  mn: "167712",
  mp: "456054",
} as const;

/** Sede principal: consultorio privado. Alimenta JSON-LD y debe coincidir con Google. */
export const OFFICE = {
  name: "Sanatorio Las Lomas - Sede Nordelta",
  shortName: "Sanatorio Las Lomas Nordelta",
  street: "Av. de los Lagos 6785",
  locality: "Nordelta, Tigre",
  region: "Buenos Aires",
  postalCode: "1670",
  country: "AR",
  lat: -34.4004847,
  lng: -58.6530865,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sanatorio+Las+Lomas+Nordelta+Av.+de+los+Lagos+6785",
  hours: [{ days: ["Wednesday"], opens: "08:00", closes: "11:30" }],
  hoursDisplay: "Miércoles de 8:00 a 11:30",
} as const;

/** Hospital público: se informa que atiende ahí, sin días publicados. */
export const HOSPITAL = {
  name: 'Hospital Interzonal General de Agudos “Eva Perón” (ex Castex)',
  shortName: "Hospital Eva Perón (ex Castex)",
  street: "Av. Dr. Ricardo Balbín 3200",
  locality: "General San Martín",
  region: "Buenos Aires",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hospital+Eva+Peron+ex+Castex+Av.+Ricardo+Balbin+3200+San+Martin",
} as const;

export const AREAS_SERVED = [
  "Tigre",
  "Nordelta",
  "San Isidro",
  "Vicente López",
  "San Fernando",
  "General San Martín",
  "Ciudad Autónoma de Buenos Aires",
] as const;

/**
 * Link de WhatsApp con mensaje pre-escrito. `message` permite adaptar el texto
 * según el botón (turno, teleconsulta, cobertura, hospital).
 */
export function waLink(
  message = "Hola, quisiera pedir un turno con la Dra. Fernandez.",
): string {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  turno: "Hola, quisiera pedir un turno con la Dra. Fernandez.",
  teleconsulta:
    "Hola, quisiera pedir un turno de teleconsulta con la Dra. Fernandez.",
  cobertura:
    "Hola, quisiera saber si la Dra. Fernandez atiende con mi cobertura: ",
  hospital:
    "Hola, quisiera saber qué días atiende la Dra. Fernandez en el Hospital Eva Perón.",
  consulta: "Hola, tengo una consulta para la Dra. Fernandez: ",
} as const;
