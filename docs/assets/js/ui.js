// UI compartida
import { Store, currency } from './store.js';

export function mountHeader(){
  const header = document.querySelector('header');
  if(!header) return;
  header.innerHTML = `
    <div class="header-inner">
      <a class="logo" href="./index.html">
        <span>BA&L</span>Bonaire Arte & Larimar
      </a>
      <nav aria-label="Navegación principal">
        <a href="./index.html">Inicio</a>
        <a href="./colecciones.html">Colecciones</a>
        <a href="./sobre.html">Sobre</a>
        <a href="./contacto.html">Contacto</a>
      </nav>
      <div class="header-spacer"></div>
      <a class="btn-icon cart-button" href="./checkout.html" aria-label="Ir al checkout">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 5h2l1.2 10.2A1 1 0 009.2 16h7.6a1 1 0 00.99-.86L19 8H7m3 13a1 1 0 11-2 0 1 1 0 012 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z"/></svg>
        <span>Carrito</span>
        <span class="cart-count" id="cart-count">0</span>
      </a>
    </div>`;
  updateCartCount();
}

export function updateCartCount(){
  const el = document.getElementById('cart-count');
  if(el) el.textContent = Store.getCartCount();
}

export function toast(msg, type='info'){
  let cont = document.getElementById('toast-container');
  if(!cont){
    cont = document.createElement('div');
    cont.id = 'toast-container';
    document.body.appendChild(cont);
  }
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.innerHTML = `<svg class="toast-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M12 3a9 9 0 100 18 9 9 0 000-18z"/></svg><span>${msg}</span>`;
  cont.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translate(-50%,10px)'; setTimeout(()=>el.remove(), 220); }, 2400);
}

export function productCard(p){
  const pill = p.stock<=0? 'Sin stock' : (p.stock<=3? `Últimas ${p.stock}`:'En stock');
  const disabled = p.stock<=0? 'aria-disabled="true"' : '';
  return `
  <a class="product-card" href="./producto.html?id=${p.id}" ${disabled}>
    <div class="product-media"><img src="${p.images[0]}" alt="${p.title}"><span class="product-tag">${p.category}</span></div>
    <div class="product-body">
      <h3 class="product-title">${p.title}</h3>
      <div class="product-meta"><span>${p.materials}</span><span class="product-price">${currency(p.price)}</span></div>
      <div class="product-actions">
        <span class="pill-stock">${pill}</span>
        <span class="btn-sm btn-sm-primary">Ver producto</span>
      </div>
    </div>
  </a>`;
}
