export const BRAND_NAME = 'Fali Digital'

// Marcador: reemplazar por el número real de WhatsApp (formato internacional, sin signos).
const WHATSAPP_NUMBER = '50683162053'

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_GENERAL_URL = buildWhatsAppUrl(
  'Hola, quiero información sobre las landing pages',
)
