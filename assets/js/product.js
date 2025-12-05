import { Store, currency } from './store.js';
import { mountHeader, toast } from './ui.js';

function getId(){ return new URLSearchParams(location.search).get('id'); }

async function init(){
  mountHeader();
  const pId = getId();
  const products = await Store.loadProducts();
  const p = products.find(x=>x.id===pId);
  if(!p){ document.getElementById('content').innerHTML = '<p>Producto no encontrado.</p>'; return; }

  document.title = `${p.title} · Bonaire Arte & Larimar`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if(metaDesc) metaDesc.setAttribute('content', p.description);

  const main = document.getElementById('content');
  main.innerHTML = `
    <div class="product-detail">
      <div class="gallery">
        <div class="main-img"><img id="main-img" src="${p.images[0]}" alt="${p.title}"></div>
        <div class="thumbs">${p.images.map((src,i)=>`<button class="thumb ${i===0?'active':''}" data-idx="${i}"><img src="${src}" alt="thumb ${i+1}"></button>`).join('')}</div>
      </div>
      <div class="info">
        <h1>${p.title}</h1>
        <div class="price">${currency(p.price)}</div>
        <p class="materials">${p.materials}</p>
        <p>${p.description}</p>
        <div class="quantity-row">
          <button id="minus" class="quantity-btn">−</button>
          <span id="qty" class="quantity-value">1</span>
          <button id="plus" class="quantity-btn">+</button>
        </div>
        <div class="cta-row">
          <button id="add" class="btn-cta" ${p.stock<=0?'disabled':''}>Añadir al carrito</button>
          <a class="btn-ghost" href="./checkout.html">Comprar ahora</a>
        </div>
        <div class="tags">${(p.tags||[]).map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>`;

  const thumbs = document.querySelector('.thumbs');
  const mainImg = document.getElementById('main-img');
  thumbs.addEventListener('click', (e)=>{
    const b = e.target.closest('.thumb'); if(!b) return;
    document.querySelectorAll('.thumb').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    mainImg.src = p.images[+b.dataset.idx];
  });

  let qty = 1; const qtyEl = document.getElementById('qty');
  document.getElementById('plus').addEventListener('click', ()=>{ qty++; qtyEl.textContent=qty; });
  document.getElementById('minus').addEventListener('click', ()=>{ qty=Math.max(1,qty-1); qtyEl.textContent=qty; });
  document.getElementById('add').addEventListener('click', ()=>{ Store.add(p.id, qty); toast('Añadido al carrito', 'success'); });
}

document.addEventListener('DOMContentLoaded', init);
