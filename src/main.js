import { EMAIL, products, sections, SHOP_URL, WHATSAPP } from './data.js';
import './style.css';

const app = document.querySelector('#app');
const waLink = (text = 'Hola, quisiera consultar por ZAHIR IBAN.') => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
let activePage = 'home';
let searchTerm = '';
let sortOrder = 'featured';
let cartOpen = false;

function icon(name) {
  const common = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const paths = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
  };
  return `<svg ${common}>${paths[name] || ''}</svg>`;
}

function header() {
  return `<div class="announcement">INDUMENTARIA URBANA <span>·</span> CONSULTÁ STOCK Y ENVÍOS POR WHATSAPP</div>
  <header class="header"><a class="wordmark" href="#home" aria-label="ZAHIR IBAN, inicio">ZAHIR IBAN<span class="wordmark-dot">.</span></a>
    <nav class="desktop-nav" aria-label="Navegación principal">${sections.slice(0, 5).map(s => `<a href="#${s.id}" class="${activePage === s.id ? 'selected' : ''}">${s.label}</a>`).join('')}</nav>
    <div class="header-actions"><button class="icon-button search-toggle" aria-label="Buscar">${icon('search')}</button><button class="icon-button" data-cart aria-label="Abrir carrito">${icon('bag')}<span class="cart-count">0</span></button><button class="icon-button mobile-menu-toggle" aria-label="Abrir menú">${icon('menu')}</button></div>
  </header><div class="mobile-nav" hidden>${sections.map(s => `<a href="#${s.id}">${s.label}</a>`).join('')}</div>
  <div class="search-panel" hidden><label for="site-search">Buscar en los productos publicados</label><div class="search-field">${icon('search')}<input id="site-search" type="search" placeholder="Ej. remera Casablanca" value="${escapeHtml(searchTerm)}"><button class="text-button" data-clear-search>Limpiar</button></div></div>`;
}

function footer() {
  return `<footer class="footer"><div class="footer-main"><div><a class="wordmark footer-mark" href="#home">ZAHIR IBAN<span class="wordmark-dot">.</span></a><p class="muted footer-copy">Indumentaria urbana.<br>Consultá catálogo y disponibilidad en la tienda oficial.</p></div><div><h3>Explorar</h3><div class="footer-links"><a href="#catalog">Catálogo</a><a href="#about">La marca</a><a href="#orders">Encargos</a><a href="#buy">Cómo comprar</a></div></div><div><h3>Ayuda</h3><div class="footer-links"><a href="#faq">Preguntas frecuentes</a><a href="#sizes">Guía de talles</a><a href="#returns">Devoluciones</a><a href="#contact">Contacto</a></div></div><div><h3>Contacto</h3><div class="footer-links"><a href="${waLink()}" target="_blank" rel="noreferrer">WhatsApp +54 9 223 341 5100</a><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${SHOP_URL}" target="_blank" rel="noreferrer">Tienda oficial ${icon('arrow')}</a></div></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ZAHIR IBAN</span><span>Información y condiciones: confirmar siempre en la tienda oficial.</span></div></footer>`;
}

function homePage() {
  return `<main><section class="hero"><div class="hero-copy"><span class="eyebrow">ZAHIR IBAN · ESTILO URBANO</span><h1>Tu estilo.<br><em>Sin pedir permiso.</em></h1><p>Explorá la selección de indumentaria y consultá disponibilidad directamente con la tienda.</p><div class="hero-actions"><a class="button button-light" href="#catalog">Ver catálogo ${icon('arrow')}</a><a class="button button-outline" href="${SHOP_URL}" target="_blank" rel="noreferrer">Ir a tienda oficial</a></div><div class="hero-note"><span class="live-dot"></span>Stock, talles y precios: confirmar en tienda</div></div><div class="hero-art" aria-label="Área reservada para fotografía original de la marca"><div class="art-frame"><span class="art-index">01 / ZI</span><span class="art-vertical">BUILT FOR EVERYDAY</span><div class="art-center">ZI<span>URBAN GOODS</span></div><span class="art-bottom">FOTOGRAFÍA ORIGINAL PENDIENTE DE RECUPERAR</span></div></div><div class="hero-scroll">DESLIZÁ PARA EXPLORAR <span>↓</span></div></section>
  <section class="trust-strip"><div><span class="trust-symbol">01</span><div><b>Compra informada</b><small>Consultá stock antes de comprar</small></div></div><div><span class="trust-symbol">02</span><div><b>Atención directa</b><small>Contacto por WhatsApp y email</small></div></div><div><span class="trust-symbol">03</span><div><b>Tienda oficial</b><small>Precios actualizados en origen</small></div></div></section>
  <section class="section featured" id="featured"><div class="section-heading"><div><span class="eyebrow">SELECCIÓN</span><h2>En la tienda oficial</h2></div><a class="underlink" href="#catalog">Ver catálogo <span>↗</span></a></div>${productGrid(products.slice(0, 2))}<p class="data-note">Los precios, imágenes originales, talles y stock no pudieron verificarse desde este entorno. No se muestran valores ni disponibilidad estimados.</p></section>
  <section class="brand-band"><span class="eyebrow">ZAHIR IBAN</span><h2>La calle es tuya.<br>Vestite como tal.</h2><a class="button button-dark" href="${waLink('Hola, quiero conocer la colección de ZAHIR IBAN.')}" target="_blank" rel="noreferrer">Consultar por WhatsApp ${icon('arrow')}</a></section>
  <section class="section info-cards"><div class="section-heading"><div><span class="eyebrow">INFORMACIÓN</span><h2>Lo que necesitás saber</h2></div></div><div class="info-grid"><a href="#buy"><span>01</span><h3>Cómo comprar</h3><p>Consultá el proceso publicado por la tienda.</p>${icon('arrow')}</a><a href="#sizes"><span>02</span><h3>Talles</h3><p>Confirmá las medidas disponibles antes de elegir.</p>${icon('arrow')}</a><a href="#orders"><span>03</span><h3>Encargos</h3><p>Contactá a la tienda para consultas de encargos.</p>${icon('arrow')}</a></div></section></main>`;
}

function productGrid(list) {
  if (!list.length) return `<div class="empty-state"><span class="empty-mark">—</span><h3>No encontramos productos</h3><p>Probá con otra búsqueda o visitá el catálogo de la tienda oficial.</p><a class="underlink" href="${SHOP_URL}" target="_blank" rel="noreferrer">Abrir tienda oficial ↗</a></div>`;
  return `<div class="product-grid">${list.map(p => `<article class="product-card"><a class="product-image" href="${p.sourceUrl}" target="_blank" rel="noreferrer" aria-label="Consultar ${escapeHtml(p.name)} en la tienda oficial"><div class="image-placeholder"><span class="placeholder-mark">ZI</span><span>IMAGEN ORIGINAL NO DISPONIBLE</span></div><span class="image-arrow">↗</span></a><div class="product-info"><div><span class="product-category">${escapeHtml(p.category)}</span><h3>${escapeHtml(p.name)}</h3></div><div class="product-price">Precio en tienda oficial</div></div><div class="product-meta"><span class="availability"><i></i>${escapeHtml(p.status)}</span><a class="product-cta" href="${p.sourceUrl}" target="_blank" rel="noreferrer">Ver producto ${icon('arrow')}</a></div></article>`).join('')}</div>`;
}

function catalogPage() {
  let filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  if (sortOrder === 'name') filtered = [...filtered].sort((a,b) => a.name.localeCompare(b.name));
  return `<main class="page-shell"><div class="page-intro"><span class="eyebrow">EXPLORÁ LA COLECCIÓN</span><h1>Catálogo</h1><p>Productos con enlace directo a sus fichas en la tienda oficial. Para datos vigentes, consultá allí precio, talles y stock.</p></div><div class="catalog-toolbar"><span>${filtered.length} ${filtered.length === 1 ? 'producto con enlace verificado' : 'productos con enlace verificado'}</span><div><label for="sort-select">Ordenar</label><select id="sort-select"><option value="featured" ${sortOrder==='featured'?'selected':''}>Relevancia</option><option value="name" ${sortOrder==='name'?'selected':''}>Nombre A–Z</option></select></div></div>${productGrid(filtered)}<div class="catalog-note"><b>¿Buscás otro modelo?</b><p>El catálogo completo y actualizado está en la tienda oficial. La información que falta no se completa con precios o stock estimados.</p><a class="button button-dark" href="${SHOP_URL}" target="_blank" rel="noreferrer">Visitar tienda oficial ${icon('arrow')}</a></div></main>`;
}

const infoContent = {
  about: ['Quiénes somos', 'ZAHIR IBAN es una marca de indumentaria urbana. Para conocer más sobre la tienda y su propuesta, consultá sus canales oficiales. No se encontró una descripción institucional verificable para reproducir aquí.', 'Ver tienda oficial'],
  buy: ['Cómo comprar', 'La tienda oficial publica una página con información sobre cómo comprar. Consultá allí el procedimiento actualizado, opciones de pago y condiciones antes de realizar una compra.', 'Leer cómo comprar'],
  returns: ['Política de devolución', 'No se pudo verificar una política de devolución publicada para esta tienda. Para evitar información incorrecta, consultá directamente con ZAHIR IBAN antes de comprar.', 'Consultar por WhatsApp'],
  faq: ['Preguntas frecuentes', 'No se recuperó una página de preguntas frecuentes verificable. Escribinos por WhatsApp para confirmar talles, disponibilidad, envíos y cualquier otra consulta.', 'Hacer una consulta'],
  sizes: ['Guía de talles', 'No se pudo recuperar una guía oficial de talles. Las medidas y la disponibilidad pueden variar según el producto; confirmalas con la tienda antes de elegir.', 'Consultar talles'],
  orders: ['Encargos', 'La tienda oficial tiene una sección de encargos. Consultá allí el alcance, tiempos y condiciones vigentes; no se muestran plazos que no hayan podido verificarse.', 'Ver información de encargos'],
  contact: ['Contacto', 'Contactá directamente a ZAHIR IBAN para consultar sobre productos, stock, talles y envíos.', 'Escribir por WhatsApp'],
};
function infoPage(id) {
  const [title, body, cta] = infoContent[id];
  let url = SHOP_URL;
  let external = true;
  let label = cta;
  if (id === 'buy') url = `${SHOP_URL}como-comprar`;
  else if (id === 'orders') url = `${SHOP_URL}encargos/`;
  else if (['returns','faq','sizes','contact'].includes(id)) { url = waLink(`Hola, quisiera consultar sobre ${title.toLowerCase()} en ZAHIR IBAN.`); }
  return `<main class="page-shell info-page"><span class="eyebrow">ZAHIR IBAN · INFORMACIÓN</span><h1>${title}</h1><div class="info-panel"><div class="info-panel-number">${String(sections.findIndex(s=>s.id===id)).padStart(2,'0')}</div><div><p>${body}</p><div class="contact-details"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${waLink()}" target="_blank" rel="noreferrer">WhatsApp +54 9 223 341 5100</a></div><a class="button button-dark" href="${url}" ${external?'target="_blank" rel="noreferrer"':''}>${label} ${icon('arrow')}</a></div></div></main>`;
}
function cartDrawer() { return `<div class="overlay ${cartOpen?'visible':''}" data-close-cart></div><aside class="cart-drawer ${cartOpen?'open':''}" aria-label="Carrito"><div class="cart-head"><h2>Tu selección</h2><button class="icon-button" data-close-cart aria-label="Cerrar carrito">${icon('close')}</button></div><div class="cart-empty"><span class="empty-mark">○</span><h3>La compra se completa en la tienda oficial</h3><p>Este sitio no tiene integración de pagos ni inventario. Confirmá el producto, precio y disponibilidad directamente con ZAHIR IBAN.</p><a class="button button-dark" href="${SHOP_URL}" target="_blank" rel="noreferrer">Ir a tienda oficial ${icon('arrow')}</a><a class="underlink" href="${waLink()}" target="_blank" rel="noreferrer">Consultar por WhatsApp</a></div></aside>`; }
function render() {
  const page = activePage === 'home' ? homePage() : activePage === 'catalog' ? catalogPage() : infoPage(activePage);
  app.innerHTML = `${header()}${page}${footer()}<a class="whatsapp-float" href="${waLink()}" target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><span>WA</span></a>${cartDrawer()}`;
  bindEvents();
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function bindEvents() {
  app.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    if (!sections.some(s => s.id === id)) return;
    e.preventDefault(); activePage = id; searchTerm = ''; history.pushState({page:id}, '', `#${id}`); render(); window.scrollTo(0,0);
  }));
  app.querySelector('.mobile-menu-toggle')?.addEventListener('click', () => { const nav=app.querySelector('.mobile-nav'); nav.hidden=!nav.hidden; });
  app.querySelector('.search-toggle')?.addEventListener('click', () => { const panel=app.querySelector('.search-panel'); panel.hidden=!panel.hidden; if(!panel.hidden) app.querySelector('#site-search')?.focus(); });
  app.querySelector('#site-search')?.addEventListener('input', e => { searchTerm=e.target.value; if(activePage!=='catalog'){activePage='catalog';history.pushState({page:'catalog'},'','#catalog');render(); const input=app.querySelector('#site-search'); if(input){input.value=searchTerm;input.focus();}} else render(); });
  app.querySelector('[data-clear-search]')?.addEventListener('click',()=>{searchTerm='';render();});
  app.querySelector('#sort-select')?.addEventListener('change',e=>{sortOrder=e.target.value;render();});
  app.querySelector('[data-cart]')?.addEventListener('click',()=>{cartOpen=true;render();});
  app.querySelectorAll('[data-close-cart]').forEach(el=>el.addEventListener('click',()=>{cartOpen=false;render();}));
}
window.addEventListener('popstate',()=>{const id=location.hash.slice(1);activePage=sections.some(s=>s.id===id)?id:'home';render();});
const initial = location.hash.slice(1); activePage = sections.some(s=>s.id===initial) ? initial : 'home'; render();
