export type ThumbnailLayout =
  | 'informative'
  | 'restaurant'
  | 'profile'
  | 'lodging'
  | 'campaign'

export type Category = {
  id: string
  name: string
  price?: number
  priceLabel?: string
  showHostingNote?: boolean
  summary: string
  includes: string[]
  thumbnail: ThumbnailLayout
  previewImage: string
  // Marcador: reemplazar cada enlace por el ejemplo publicado de la categoría.
  exampleUrl: string
  whatsappLabel?: string
}

const PLACEHOLDER_EXAMPLE_URL = 'https://ejemplo-categoria.vercel.app'

export const categories: Category[] = [
  {
    id: 'informativa',
    name: 'Página Informativa',
    price: 90,
    summary: 'Una página clara para que te encuentren y sepan cómo contactarte.',
    includes: [
      'Portada',
      'Información del negocio',
      'Ubicación con botones a Google Maps y Waze y horarios',
      'Botones de contacto y redes sociales',
    ],
    thumbnail: 'informative',
    previewImage: '/preview-informativa.webp',
    exampleUrl: 'https://demo-pagina-informativa.vercel.app/',
  },
  {
    id: 'restaurante',
    name: 'Restaurante / Cafetería',
    price: 120,
    summary: 'Muestra tu carta, tu espacio y tu historia para invitar a visitarte.',
    includes: [
      'Portada',
      'Galería de fotos',
      'Breve historia',
      'Menú interactivo',
      'Reseñas de clientes',
      'Ubicación con botones a Google Maps y Waze',
      'Botón de WhatsApp para reservas y consultas',
    ],
    thumbnail: 'restaurant',
    previewImage: '/preview-restaurante.webp',
    exampleUrl: 'https://demo-restaurante-mirador.vercel.app/',
  },
  {
    id: 'restaurante-pedidos',
    name: 'Restaurante / Cafetería (Con Pedidos a WhatsApp)',
    price: 250,
    showHostingNote: true,
    summary:
      'Portada, historia/galería, menú interactivo, ubicación, horarios y carrito ligero para agregar platos, sumar el total en pantalla y enviar el pedido armado directo a WhatsApp (sin pasarela de pagos ni base de datos).',
    includes: [],
    thumbnail: 'restaurant',
    previewImage: '/preview-restaurante-pedidos.webp',
    exampleUrl: 'https://demo-restaurante-conpedidos.vercel.app/',
    whatsappLabel: 'Restaurante / Cafetería (Con Pedidos a WhatsApp) - $250',
  },
  {
    id: 'tienda-pedidos',
    name: 'Tienda en línea (Pedidos por WhatsApp)',
    price: 250,
    showHostingNote: true,
    summary:
      'Para tiendas con inventarios de menos de 100 artículos, con pedidos directamente por WhatsApp.',
    includes: [],
    thumbnail: 'restaurant',
    previewImage: '/preview-tienda.webp',
    exampleUrl: 'https://demo-tienda-pedidos-wa.vercel.app/',
    whatsappLabel: 'Tienda en línea (Pedidos por WhatsApp) - $250',
  },
  {
    id: 'marca-personal',
    name: 'Negocio o Marca Personal',
    price: 120,
    summary:
      'Para profesionales independientes como abogados, nutricionistas, dentistas o ingenieros.',
    includes: [
      'Portada y presentación',
      'Catálogo de servicios (sin carrito de compras)',
      'Ubicación y horarios',
      'Reseñas de clientes',
      'Contacto directo',
    ],
    thumbnail: 'profile',
    previewImage: '/preview-marca-personal.webp',
    exampleUrl: 'https://demo-nutricionista-cr.vercel.app/',
  },
  {
    id: 'hospedajes',
    name: 'Hospedajes',
    price: 140,
    summary: 'Presenta tu alojamiento y envía a tus huéspedes a reservar en su plataforma.',
    includes: [
      'Portada',
      'Galería de fotos',
      'Descripción y amenidades',
      'Reseñas de clientes',
      'Ubicación con botones a Google Maps y Waze',
      'Botones de reserva hacia Airbnb, Booking u otra plataforma',
    ],
    thumbnail: 'lodging',
    previewImage: '/preview-hospedaje.webp',
    exampleUrl: 'https://demo-hospedaje-drab.vercel.app/',
  },
  {
    id: 'campanas',
    name: 'Eventos, Campañas y Lanzamientos',
    price: 90,
    summary: 'Una página enfocada en una fecha, promoción o lanzamiento puntual.',
    includes: ['Mensaje principal de la fecha o promoción', 'Llamado a la acción directo'],
    thumbnail: 'campaign',
    previewImage: '/preview-evento.webp',
    exampleUrl: 'https://demo-evento-sigma.vercel.app/',
  },
  {
    id: 'invitaciones-digitales',
    name: 'Invitaciones Digitales',
    priceLabel: 'Ver paquetes en catálogo',
    showHostingNote: false,
    summary:
      'Invitaciones web interactivas para bodas, cumpleaños, baby showers y eventos especiales, con historia, ubicación, cuenta regresiva y confirmación de asistencia.',
    includes: [],
    thumbnail: 'campaign',
    previewImage: '/preview-invitaciones.webp',
    exampleUrl: 'https://fali-digital-final.vercel.app',
    whatsappLabel: 'Invitaciones Digitales',
  },
]
