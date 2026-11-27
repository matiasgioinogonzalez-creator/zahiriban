export const SHOP_URL = 'https://zahiriban.mitiendanube.com/';
export const WHATSAPP = '5492233415100';
export const EMAIL = 'zahirbenjita@gmail.com';

// Only product records with exact official source URLs are included here.
// Current prices, photos and variant stock could not be verified reliably,
// so they are intentionally not fabricated and checkout is not enabled.
export const products = [
  {
    id: 'bape-dollar-black',
    name: 'Remera Bape dólar negra',
    category: 'Indumentaria',
    sourceUrl: 'https://zahiriban.mitiendanube.com/productos/remera-bape-dolar-negra-16if2/',
    verifiedPrice: null,
    image: null,
    status: 'Consultar disponibilidad',
  },
  {
    id: 'casablanca',
    name: 'Remera Casablanca',
    category: 'Indumentaria',
    sourceUrl: 'https://zahiriban.mitiendanube.com/productos/remera-casablanca-n9ps0/',
    verifiedPrice: null,
    image: null,
    status: 'Consultar disponibilidad',
  },
];

export const sections = [
  { id: 'home', label: 'Inicio' },
  { id: 'catalog', label: 'Catálogo' },
  { id: 'about', label: 'La marca' },
  { id: 'buy', label: 'Cómo comprar' },
  { id: 'returns', label: 'Devoluciones' },
  { id: 'faq', label: 'Preguntas frecuentes' },
  { id: 'sizes', label: 'Guía de talles' },
  { id: 'orders', label: 'Encargos' },
  { id: 'contact', label: 'Contacto' },
];
