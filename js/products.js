/* ==========================================================================
   LUMEN — Product Data & Rendering
   ========================================================================== */

const PRODUCTS = [
  { id:'p01', name:'Aether Wireless ANC Headphones', cat:'Headphones', brand:'Aether', price:189, old:249, rating:4.7, reviews:312, stock:'in', img:'https://picsum.photos/seed/lumen-headphone1/700/700', img2:'https://picsum.photos/seed/lumen-headphone1b/700/700', badge:'sale', desc:'Studio-grade active noise cancelling headphones with 40-hour battery life and adaptive sound.', colors:['#1a1a1a','#c9a876','#5b6b73'], date:'2026-06-20' },
  { id:'p02', name:'Solace Pro Smartwatch 45mm', cat:'Smartwatches', brand:'Solace', price:329, old:389, rating:4.5, reviews:198, stock:'in', img:'https://picsum.photos/seed/lumen-watch1/700/700', img2:'https://picsum.photos/seed/lumen-watch1b/700/700', badge:'new', desc:'Titanium-cased smartwatch with GPS, ECG sensor, and a seven-day battery.', colors:['#1a1a1a','#e5e5e5','#0e7c6b'], date:'2026-06-28' },
  { id:'p03', name:'Trailhead Runner Sneakers', cat:'Shoes', brand:'Trailhead', price:112, old:140, rating:4.3, reviews:451, stock:'low', img:'https://picsum.photos/seed/lumen-shoe1/700/700', img2:'https://picsum.photos/seed/lumen-shoe1b/700/700', badge:'sale', desc:'Lightweight knit sneakers built for daily runs with responsive foam cushioning.', sizes:['7','8','9','10','11'], date:'2026-05-14' },
  { id:'p04', name:'Voyage Leather Weekender Bag', cat:'Bags', brand:'Voyage', price:159, old:159, rating:4.8, reviews:87, stock:'in', img:'https://picsum.photos/seed/lumen-bag1/700/700', img2:'https://picsum.photos/seed/lumen-bag1b/700/700', badge:'', desc:'Full-grain leather weekender with a padded laptop sleeve and brass hardware.', colors:['#4a3222','#1a1a1a'], date:'2026-04-02' },
  { id:'p05', name:'Merino Crewneck Sweater', cat:'Clothing', brand:'Norrland', price:78, old:98, rating:4.4, reviews:203, stock:'in', img:'https://picsum.photos/seed/lumen-cloth1/700/700', img2:'https://picsum.photos/seed/lumen-cloth1b/700/700', badge:'sale', desc:'Soft 100% merino wool crewneck, machine washable and naturally odor-resistant.', sizes:['S','M','L','XL'], colors:['#26332e','#8a2e2e','#d8d2c2'], date:'2026-06-01' },
  { id:'p06', name:'Nimbus 14" Ultralight Laptop', cat:'Laptops', brand:'Nimbus', price:1099, old:1249, rating:4.6, reviews:154, stock:'in', img:'https://picsum.photos/seed/lumen-laptop1/700/700', img2:'https://picsum.photos/seed/lumen-laptop1b/700/700', badge:'new', desc:'14-inch ultralight laptop with a 2.8K display and 18-hour battery life.', date:'2026-06-30' },
  { id:'p07', name:'Frameworx Mirrorless Camera', cat:'Cameras', brand:'Frameworx', price:899, old:899, rating:4.9, reviews:76, stock:'in', img:'https://picsum.photos/seed/lumen-camera1/700/700', img2:'https://picsum.photos/seed/lumen-camera1b/700/700', badge:'', desc:'24MP mirrorless camera with in-body stabilization and 4K60 video.', date:'2026-03-11' },
  { id:'p08', name:'Loop Braided Charging Cable Set', cat:'Accessories', brand:'Loop', price:24, old:32, rating:4.2, reviews:512, stock:'in', img:'https://picsum.photos/seed/lumen-acc1/700/700', img2:'https://picsum.photos/seed/lumen-acc1b/700/700', badge:'sale', desc:'Braided nylon fast-charging cable set, USB-C and Lightning included.', date:'2026-05-27' },
  { id:'p09', name:'Aether Studio Over-Ear Monitors', cat:'Headphones', brand:'Aether', price:249, old:249, rating:4.6, reviews:64, stock:'out', img:'https://picsum.photos/seed/lumen-headphone2/700/700', img2:'https://picsum.photos/seed/lumen-headphone2b/700/700', badge:'', desc:'Reference studio monitor headphones tuned flat for accurate mixing.', date:'2026-02-19' },
  { id:'p10', name:'Solace Lite Fitness Band', cat:'Smartwatches', brand:'Solace', price:59, old:79, rating:4.1, reviews:389, stock:'in', img:'https://picsum.photos/seed/lumen-watch2/700/700', img2:'https://picsum.photos/seed/lumen-watch2b/700/700', badge:'sale', desc:'Slim fitness band with sleep tracking and a two-week battery life.', date:'2026-06-15' },
  { id:'p11', name:'Trailhead Alpine Boots', cat:'Shoes', brand:'Trailhead', price:149, old:149, rating:4.5, reviews:132, stock:'in', img:'https://picsum.photos/seed/lumen-shoe2/700/700', img2:'https://picsum.photos/seed/lumen-shoe2b/700/700', badge:'new', sizes:['8','9','10','11','12'], desc:'Waterproof alpine boots with Vibram soles for all-terrain grip.', date:'2026-07-01' },
  { id:'p12', name:'Voyage Canvas Tote', cat:'Bags', brand:'Voyage', price:49, old:65, rating:4.0, reviews:210, stock:'in', img:'https://picsum.photos/seed/lumen-bag2/700/700', img2:'https://picsum.photos/seed/lumen-bag2b/700/700', badge:'sale', desc:'Heavyweight canvas tote with reinforced base and leather straps.', date:'2026-01-22' },
  { id:'p13', name:'Norrland Wool Overcoat', cat:'Clothing', brand:'Norrland', price:219, old:259, rating:4.7, reviews:58, stock:'low', img:'https://picsum.photos/seed/lumen-cloth2/700/700', img2:'https://picsum.photos/seed/lumen-cloth2b/700/700', badge:'sale', sizes:['S','M','L','XL'], desc:'Tailored wool-blend overcoat with a full satin lining.', date:'2026-06-05' },
  { id:'p14', name:'Nimbus 16" Creator Laptop', cat:'Laptops', brand:'Nimbus', price:1699, old:1899, rating:4.8, reviews:91, stock:'in', img:'https://picsum.photos/seed/lumen-laptop2/700/700', img2:'https://picsum.photos/seed/lumen-laptop2b/700/700', badge:'sale', desc:'16-inch creator laptop with discrete graphics and a mini-LED display.', date:'2026-05-30' },
  { id:'p15', name:'Frameworx Prime 35mm Lens', cat:'Cameras', brand:'Frameworx', price:429, old:429, rating:4.9, reviews:47, stock:'in', img:'https://picsum.photos/seed/lumen-camera2/700/700', img2:'https://picsum.photos/seed/lumen-camera2b/700/700', badge:'new', desc:'Fast 35mm f/1.4 prime lens with silent autofocus motor.', date:'2026-06-25' },
  { id:'p16', name:'Loop MagSafe Power Bank', cat:'Accessories', brand:'Loop', price:39, old:49, rating:4.3, reviews:276, stock:'in', img:'https://picsum.photos/seed/lumen-acc2/700/700', img2:'https://picsum.photos/seed/lumen-acc2b/700/700', badge:'', desc:'10,000mAh magnetic power bank with 15W wireless output.', date:'2026-04-18' },
  { id:'p17', name:'Aether Sport Earbuds', cat:'Headphones', brand:'Aether', price:99, old:129, rating:4.4, reviews:334, stock:'in', img:'https://picsum.photos/seed/lumen-headphone3/700/700', img2:'https://picsum.photos/seed/lumen-headphone3b/700/700', badge:'sale', desc:'Sweat-resistant earbuds with secure ear hooks and 8-hour playback.', date:'2026-03-29' },
  { id:'p18', name:'Solace Kids GPS Watch', cat:'Smartwatches', brand:'Solace', price:89, old:89, rating:4.0, reviews:71, stock:'in', img:'https://picsum.photos/seed/lumen-watch3/700/700', img2:'https://picsum.photos/seed/lumen-watch3b/700/700', badge:'', desc:'Kid-friendly GPS watch with SOS calling and school mode.', date:'2026-02-08' },
  { id:'p19', name:'Trailhead Canvas Slip-Ons', cat:'Shoes', brand:'Trailhead', price:64, old:80, rating:3.9, reviews:145, stock:'out', img:'https://picsum.photos/seed/lumen-shoe3/700/700', img2:'https://picsum.photos/seed/lumen-shoe3b/700/700', badge:'sale', sizes:['6','7','8','9','10'], desc:'Easy slip-on canvas shoes with a recycled rubber sole.', date:'2026-01-30' },
  { id:'p20', name:'Voyage Structured Backpack', cat:'Bags', brand:'Voyage', price:139, old:139, rating:4.6, reviews:118, stock:'in', img:'https://picsum.photos/seed/lumen-bag3/700/700', img2:'https://picsum.photos/seed/lumen-bag3b/700/700', badge:'new', desc:'Structured commuter backpack with a hidden anti-theft pocket.', date:'2026-06-27' },
];

const CATEGORY_IMAGES = {
  Headphones:'https://picsum.photos/seed/lumen-cat-headphones/500/500',
  Smartwatches:'https://picsum.photos/seed/lumen-cat-watches/500/500',
  Shoes:'https://picsum.photos/seed/lumen-cat-shoes/500/500',
  Bags:'https://picsum.photos/seed/lumen-cat-bags/500/500',
  Clothing:'https://picsum.photos/seed/lumen-cat-clothing/500/500',
  Laptops:'https://picsum.photos/seed/lumen-cat-laptops/500/500',
  Cameras:'https://picsum.photos/seed/lumen-cat-cameras/500/500',
  Accessories:'https://picsum.photos/seed/lumen-cat-accessories/500/500',
};

function money(n){ return '$' + n.toLocaleString('en-US', { minimumFractionDigits:2, maximumFractionDigits:2 }); }

function starString(rating){
  let out = '';
  for(let i=1;i<=5;i++){
    if(rating >= i) out += '<i class="fa-solid fa-star"></i>';
    else if(rating >= i - 0.5) out += '<i class="fa-solid fa-star-half-stroke"></i>';
    else out += '<i class="fa-regular fa-star"></i>';
  }
  return out;
}

function stockLabel(s){
  if(s === 'in') return { text:'In Stock', cls:'' };
  if(s === 'low') return { text:'Low Stock', cls:'low' };
  return { text:'Out of Stock', cls:'out' };
}

function productCardHTML(p){
  const stock = stockLabel(p.stock);
  const wished = isWished(p.id);
  return `
  <div class="product-card reveal in" data-id="${p.id}" data-cat="${p.cat}" data-brand="${p.brand}" data-price="${p.price}" data-rating="${p.rating}" data-date="${p.date}">
    <div class="pc-media">
      <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
      <div class="pc-badge">
        ${p.badge === 'sale' ? '<span class="badge badge-sale">SALE</span>' : ''}
        ${p.badge === 'new' ? '<span class="badge badge-new">NEW</span>' : ''}
        ${p.stock === 'out' ? '<span class="badge badge-out">SOLD OUT</span>' : ''}
      </div>
      <button class="btn-icon pc-wish ${wished ? 'active' : ''}" aria-label="Toggle wishlist" onclick="toggleWishlist('${p.id}', this)"><i class="fa-${wished ? 'solid' : 'regular'} fa-heart" style="${wished ? 'color:var(--danger)' : ''}"></i></button>
      <a href="product-details.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
      <button class="pc-quick" onclick="openQuickView('${p.id}')"><i class="fa-regular fa-eye"></i> Quick View</button>
    </div>
    <div class="pc-body">
      <span class="pc-cat">${p.cat}</span>
      <h3 class="pc-title"><a href="product-details.html?id=${p.id}">${p.name}</a></h3>
      <div class="pc-rating">${starString(p.rating)} <span>(${p.reviews})</span></div>
      <div class="pc-price">
        <span class="now">${money(p.price)}</span>
        ${p.old > p.price ? `<span class="old">${money(p.old)}</span>` : ''}
      </div>
      <span class="pc-stock ${stock.cls}">${stock.text}</span>
      <div class="pc-actions">
        <button class="btn btn-primary btn-block btn-sm" ${p.stock==='out'?'disabled style="opacity:.5;cursor:not-allowed"':''} onclick="addToCart('${p.id}',1)"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
      </div>
    </div>
  </div>`;
}

function renderGrid(container, list){
  if(!container) return;
  if(list.length === 0){
    container.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <i class="fa-solid fa-magnifying-glass-minus"></i>
      <h3>No products found</h3>
      <p>Try adjusting your filters or search terms.</p>
    </div>`;
    return;
  }
  container.innerHTML = list.map(productCardHTML).join('');
}

/* ---------------- Home page renders ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  const featured = document.getElementById('featuredProducts');
  if(featured) renderGrid(featured, PRODUCTS.slice(0,8));

  const bestSellers = document.getElementById('bestSellers');
  if(bestSellers) renderGrid(bestSellers, [...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,4));

  const newArrivals = document.getElementById('newArrivals');
  if(newArrivals) renderGrid(newArrivals, [...PRODUCTS].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,4));

  const flashSale = document.getElementById('flashSaleProducts');
  if(flashSale) renderGrid(flashSale, PRODUCTS.filter(p=>p.badge==='sale').slice(0,4));

  const catGrid = document.getElementById('categoryGrid');
  if(catGrid){
    catGrid.innerHTML = Object.entries(CATEGORY_IMAGES).slice(0,8).map(([name,img])=>{
      const count = PRODUCTS.filter(p=>p.cat===name).length;
      return `<a class="cat-card reveal in" href="products.html?cat=${encodeURIComponent(name)}">
        <img src="${img}" alt="${name}" loading="lazy">
        <span class="cat-label">${name}</span>
        <span class="cat-count">${count} items</span>
      </a>`;
    }).join('');
  }

  initProductsPage();
  initProductDetailsPage();
  renderRecentlyViewed();
});

/* ---------------- Products page ---------------- */
function initProductsPage(){
  const grid = document.getElementById('productsGrid');
  if(!grid) return;

  const params = new URLSearchParams(window.location.search);
  const state = {
    search:'', cats:new Set(), brands:new Set(), maxPrice:2000, minRating:0,
    sort:'newest', page:1, perPage:8
  };
  const initCat = params.get('cat');
  if(initCat) state.cats.add(initCat);

  const catWrap = document.getElementById('catFilters');
  const brandWrap = document.getElementById('brandFilters');
  const cats = [...new Set(PRODUCTS.map(p=>p.cat))];
  const brands = [...new Set(PRODUCTS.map(p=>p.brand))];
  if(catWrap) catWrap.innerHTML = cats.map(c=>`
    <label class="filter-chip"><input type="checkbox" value="${c}" class="cat-check" ${state.cats.has(c)?'checked':''}> ${c}</label>`).join('');
  if(brandWrap) brandWrap.innerHTML = brands.map(b=>`
    <label class="filter-chip"><input type="checkbox" value="${b}" class="brand-check"> ${b}</label>`).join('');

  function apply(){
    let list = PRODUCTS.filter(p=>{
      if(state.search && !p.name.toLowerCase().includes(state.search.toLowerCase())) return false;
      if(state.cats.size && !state.cats.has(p.cat)) return false;
      if(state.brands.size && !state.brands.has(p.brand)) return false;
      if(p.price > state.maxPrice) return false;
      if(p.rating < state.minRating) return false;
      return true;
    });
    if(state.sort === 'newest') list.sort((a,b)=>new Date(b.date)-new Date(a.date));
    if(state.sort === 'popular') list.sort((a,b)=>b.reviews-a.reviews);
    if(state.sort === 'price-low') list.sort((a,b)=>a.price-b.price);
    if(state.sort === 'price-high') list.sort((a,b)=>b.price-a.price);

    const count = document.getElementById('resultsCount');
    if(count) count.textContent = `${list.length} product${list.length!==1?'s':''} found`;

    const visible = list.slice(0, state.page * state.perPage);
    renderGrid(grid, visible);

    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if(loadMoreBtn) loadMoreBtn.style.display = visible.length < list.length ? 'inline-flex' : 'none';
  }

  document.getElementById('productSearchInput')?.addEventListener('input', e=>{ state.search = e.target.value; state.page=1; apply(); });
  document.querySelectorAll('.cat-check').forEach(cb=>cb.addEventListener('change', e=>{
    e.target.checked ? state.cats.add(e.target.value) : state.cats.delete(e.target.value); state.page=1; apply();
  }));
  document.querySelectorAll('.brand-check').forEach(cb=>cb.addEventListener('change', e=>{
    e.target.checked ? state.brands.add(e.target.value) : state.brands.delete(e.target.value); state.page=1; apply();
  }));
  document.getElementById('priceRange')?.addEventListener('input', e=>{
    state.maxPrice = Number(e.target.value); document.getElementById('priceRangeVal').textContent = money(state.maxPrice); state.page=1; apply();
  });
  document.querySelectorAll('.rating-check').forEach(cb=>cb.addEventListener('change', e=>{
    state.minRating = e.target.checked ? Number(e.target.value) : 0;
    document.querySelectorAll('.rating-check').forEach(o=>{ if(o!==e.target) o.checked=false; });
    state.page=1; apply();
  }));
  document.getElementById('sortSelect')?.addEventListener('change', e=>{ state.sort = e.target.value; apply(); });
  document.getElementById('loadMoreBtn')?.addEventListener('click', ()=>{ state.page++; apply(); });
  document.getElementById('clearFiltersBtn')?.addEventListener('click', ()=>{
    state.cats.clear(); state.brands.clear(); state.maxPrice=2000; state.minRating=0; state.search='';
    document.querySelectorAll('.cat-check,.brand-check,.rating-check').forEach(cb=>cb.checked=false);
    const psi = document.getElementById('productSearchInput'); if(psi) psi.value='';
    apply();
  });

  apply();
}

/* ---------------- Quick View Modal ---------------- */
function openQuickView(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const modal = document.getElementById('quickViewModal');
  if(!modal) return;
  const stock = stockLabel(p.stock);
  modal.querySelector('.modal-box').innerHTML = `
    <button class="modal-close" onclick="closeModal('quickViewModal')"><i class="fa-solid fa-xmark"></i></button>
    <div class="qv-layout">
      <img src="${p.img}" alt="${p.name}">
      <div>
        <span class="pc-cat">${p.cat}</span>
        <h3 style="margin-top:.4rem">${p.name}</h3>
        <div class="pc-rating">${starString(p.rating)} <span>(${p.reviews} reviews)</span></div>
        <div class="pd-price"><span class="now">${money(p.price)}</span>${p.old>p.price?`<span class="old">${money(p.old)}</span>`:''}</div>
        <p>${p.desc}</p>
        <span class="pc-stock ${stock.cls}">${stock.text}</span>
        <div class="pd-cta-row">
          <button class="btn btn-primary" onclick="addToCart('${p.id}',1); closeModal('quickViewModal')"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
          <a href="product-details.html?id=${p.id}" class="btn btn-secondary">View Full Details</a>
        </div>
      </div>
    </div>`;
  modal.classList.add('open');
}
function closeModal(id){ document.getElementById(id)?.classList.remove('open'); }

/* ---------------- Product details page ---------------- */
function initProductDetailsPage(){
  const wrap = document.getElementById('pdWrap');
  if(!wrap) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || PRODUCTS[0].id;
  const p = PRODUCTS.find(x=>x.id===id) || PRODUCTS[0];
  const stock = stockLabel(p.stock);

  document.getElementById('breadcrumbCurrent').textContent = p.name;
  document.title = p.name + ' — LUMEN';

  document.getElementById('pdMainImg').src = p.img;
  document.getElementById('pdThumbs').innerHTML = [p.img, p.img2, p.img, p.img2].map((src,i)=>
    `<img src="${src}" class="${i===0?'active':''}" onclick="document.getElementById('pdMainImg').src='${src}'; document.querySelectorAll('#pdThumbs img').forEach(im=>im.classList.remove('active')); this.classList.add('active');">`
  ).join('');
  document.getElementById('pdCat').textContent = p.cat;
  document.getElementById('pdTitle').textContent = p.name;
  document.getElementById('pdRating').innerHTML = starString(p.rating) + ` <span>(${p.reviews} reviews)</span>`;
  document.getElementById('pdNow').textContent = money(p.price);
  document.getElementById('pdOld').textContent = p.old > p.price ? money(p.old) : '';
  document.getElementById('pdDesc').textContent = p.desc;
  document.getElementById('pdStock').textContent = stock.text;
  document.getElementById('pdStock').className = 'pc-stock ' + stock.cls;

  const colorWrap = document.getElementById('pdColors');
  if(p.colors && colorWrap){
    colorWrap.closest('.pd-opt-block').style.display='';
    colorWrap.innerHTML = p.colors.map((c,i)=>`<span class="pd-swatch ${i===0?'active':''}" style="background:${c}" onclick="document.querySelectorAll('.pd-swatch').forEach(s=>s.classList.remove('active'));this.classList.add('active')"></span>`).join('');
  } else if(colorWrap){ colorWrap.closest('.pd-opt-block').style.display='none'; }

  const sizeWrap = document.getElementById('pdSizes');
  if(p.sizes && sizeWrap){
    sizeWrap.closest('.pd-opt-block').style.display='';
    sizeWrap.innerHTML = p.sizes.map((s,i)=>`<span class="pd-size ${i===0?'active':''}" onclick="document.querySelectorAll('.pd-size').forEach(x=>x.classList.remove('active'));this.classList.add('active')">${s}</span>`).join('');
  } else if(sizeWrap){ sizeWrap.closest('.pd-opt-block').style.display='none'; }

  document.getElementById('pdSpecTable').innerHTML = `
    <tr><td>Brand</td><td>${p.brand}</td></tr>
    <tr><td>Category</td><td>${p.cat}</td></tr>
    <tr><td>SKU</td><td class="mono">LUM-${p.id.toUpperCase()}</td></tr>
    <tr><td>Warranty</td><td>2-year limited warranty</td></tr>
    <tr><td>Shipping weight</td><td>1.2 kg</td></tr>
    <tr><td>In the box</td><td>${p.name}, cable, quick-start guide</td></tr>`;

  document.getElementById('addToCartBtn').onclick = () => {
    const qty = Number(document.getElementById('pdQty').value);
    addToCart(p.id, qty);
  };
  document.getElementById('buyNowBtn').onclick = () => {
    const qty = Number(document.getElementById('pdQty').value);
    addToCart(p.id, qty);
    window.location.href = 'checkout.html';
  };
  document.getElementById('pdWishBtn').onclick = (e) => toggleWishlist(p.id, e.currentTarget);
  if(isWished(p.id)) document.getElementById('pdWishBtn').classList.add('active');

  // related products
  const related = PRODUCTS.filter(x=>x.cat===p.cat && x.id!==p.id).slice(0,4);
  renderGrid(document.getElementById('relatedProducts'), related.length ? related : PRODUCTS.filter(x=>x.id!==p.id).slice(0,4));

  // save recently viewed
  let rv = JSON.parse(localStorage.getItem('lumen_recent') || '[]');
  rv = rv.filter(x=>x!==p.id);
  rv.unshift(p.id);
  localStorage.setItem('lumen_recent', JSON.stringify(rv.slice(0,8)));
}

function renderRecentlyViewed(){
  const el = document.getElementById('recentlyViewed');
  if(!el) return;
  const rv = JSON.parse(localStorage.getItem('lumen_recent') || '[]');
  const list = rv.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  if(!list.length){ el.closest('.section')?.remove(); return; }
  renderGrid(el, list);
}

/* qty selector generic */
function stepQty(inputId, delta){
  const el = document.getElementById(inputId);
  let v = Number(el.value) + delta;
  if(v < 1) v = 1;
  el.value = v;
}
