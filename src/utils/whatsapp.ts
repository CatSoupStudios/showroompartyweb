import catalog from '../data/catalog.json';

/** Genera un enlace de WhatsApp con el número del negocio y un mensaje opcional. */
export function waLink(text?: string): string {
  const base = `https://wa.me/${catalog.business.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
