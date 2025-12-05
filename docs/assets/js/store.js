// Estado global y helpers de negocio
export const currency = (n) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD' }).format(n);
export const uid = () => Math.random().toString(36).slice(2,10).toUpperCase();

const CART_KEY = 'bal_cart';

export const Store = {
  products: [],
  cart: JSON.parse(localStorage.getItem(CART_KEY) || '[]'),
  shipping: 0,
  async loadProducts(){
    if(this.products.length) return this.products;
    const res = await fetch('./assets/data/products.json');
    this.products = await res.json();
    return this.products;
  },
  getCartCount(){ return this.cart.reduce((a,i)=>a+i.qty,0); },
  getSubtotal(){ return this.cart.reduce((a,i)=>a+i.qty*i.price,0); },
  save(){ localStorage.setItem(CART_KEY, JSON.stringify(this.cart)); },
  add(id, qty=1){
    const p = this.products.find(x=>x.id===id); if(!p) return;
    const found = this.cart.find(i=>i.id===id);
    if(found){ found.qty += qty; }
    else { this.cart.push({ id:p.id, title:p.title, price:p.price, images:p.images, category:p.category, qty }); }
    this.save();
  },
  remove(id){ this.cart = this.cart.filter(i=>i.id!==id); this.save(); },
  setQty(id, qty){ const it = this.cart.find(i=>i.id===id); if(!it) return; it.qty=Math.max(1,qty); this.save(); },
  clear(){ this.cart = []; this.save(); }
};
