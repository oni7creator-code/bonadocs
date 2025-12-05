import { Store, currency, uid } from './store.js';
import { mountHeader, toast } from './ui.js';

function renderList(){
  const ul = document.getElementById('summary-list');
  if(Store.cart.length===0){ ul.innerHTML = '<li>Tu carrito está vacío.</li>'; }
  else {
    ul.innerHTML = Store.cart.map(i=>`<li><span>${i.title} × ${i.qty}</span><strong>${currency(i.qty*i.price)}</strong></li>`).join('');
  }
  document.getElementById('subtotal').textContent = currency(Store.getSubtotal());
  document.getElementById('shipping').textContent = currency(Store.shipping||0);
  document.getElementById('total').textContent = currency(Store.getSubtotal() + (Store.shipping||0));
}

function bindCartControls(){
  const list = document.getElementById('cart-inline');
  if(!list) return;
  list.innerHTML = Store.cart.map(item=>`
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.images[0]}" alt="${item.title}">
      <div>
        <div class="title">${item.title}</div>
        <div class="row">
          <button data-act="minus">−</button>
          <span>${item.qty}</span>
          <button data-act="plus">+</button>
          <button data-act="remove" class="link">Eliminar</button>
        </div>
      </div>
    </div>`).join('');

  list.addEventListener('click', (e)=>{
    const item = e.target.closest('.cart-item'); if(!item) return;
    const id = item.dataset.id; const act = e.target.dataset.act;
    const found = Store.cart.find(i=>i.id===id); if(!found) return;
    if(act==='plus') Store.setQty(id, found.qty+1);
    if(act==='minus') Store.setQty(id, found.qty-1);
    if(act==='remove') Store.remove(id);
    bindCartControls(); renderList();
  });
}

function bindShipping(){
  const radios = document.querySelectorAll('input[name="shipping"]');
  radios.forEach(r=> r.addEventListener('change', ()=>{ Store.shipping = Number(r.value||0); renderList(); }));
}

function bindForm(){
  const form = document.getElementById('ck-form');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(Store.cart.length===0){ toast('Tu carrito está vacío', 'error'); return; }
    const need = ['ck-nombre','ck-email','ck-telefono','ck-direccion','ck-ciudad','ck-postal'];
    let ok = true; need.forEach(id=>{ const el = document.getElementById(id); if(!el.value.trim()){ el.classList.add('input-error'); ok=false; } else { el.classList.remove('input-error'); } });
    if(!ok){ toast('Completa los campos requeridos', 'error'); return; }

    const order = {
      id: 'BAL-'+uid(),
      items: [...Store.cart],
      subtotal: Store.getSubtotal(),
      shipping: Store.shipping,
      total: Store.getSubtotal()+ (Store.shipping||0),
      status: 'Pago pendiente',
      createdAt: new Date().toISOString()
    };

    document.getElementById('conf-id').textContent = order.id;
    document.getElementById('conf-total').textContent = currency(order.total);
    document.getElementById('conf').hidden = false;
    document.getElementById('checkout').hidden = true;

    Store.clear(); renderList();
  });
}

async function init(){
  mountHeader();
  await Store.loadProducts();
  bindCartControls();
  bindShipping();
  bindForm();
  renderList();
}

document.addEventListener('DOMContentLoaded', init);
