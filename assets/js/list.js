import { Store } from './store.js';
import { mountHeader, productCard } from './ui.js';

function filterProducts(list, q, cat){
  const qq = (q||'').trim().toLowerCase();
  return list.filter(p=>{
    const okCat = !cat || cat==='Todos' || p.category===cat;
    const hay = [p.title, p.materials, p.category, ...(p.tags||[])].join(' ').toLowerCase();
    return okCat && (!qq || hay.includes(qq));
  });
}

async function init(){
  mountHeader();
  const grid = document.getElementById('grid');
  const count = document.getElementById('count');
  const chips = [...document.querySelectorAll('.chip')];
  const input = document.getElementById('search');

  const products = await Store.loadProducts();
  let category = 'Todos';
  let query = '';

  function render(){
    const list = filterProducts(products, query, category);
    grid.innerHTML = list.map(productCard).join('');
    count.textContent = list.length;
  }

  chips.forEach(ch=> ch.addEventListener('click', ()=>{
    chips.forEach(c=>c.classList.remove('active'));
    ch.classList.add('active');
    category = ch.dataset.filterCat;
    render();
  }));

  input.addEventListener('input', ()=>{ query = input.value; render(); });

  const urlCat = new URLSearchParams(location.search).get('cat');
  if(urlCat){
    category = urlCat;
    chips.forEach(c=> c.classList.toggle('active', c.dataset.filterCat===urlCat));
  }

  render();
}

document.addEventListener('DOMContentLoaded', init);
