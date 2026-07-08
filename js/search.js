/* ==========================================================================
   LUMEN — Live Search (header)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const inputs = document.querySelectorAll('.header-search input');
  inputs.forEach(input=>{
    const results = input.closest('.header-search').querySelector('.search-live-results');
    if(!results) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if(q.length < 1){ results.classList.remove('show'); return; }
      const matches = (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []).filter(p =>
        p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
      ).slice(0, 6);

      if(!matches.length){
        results.innerHTML = `<div class="slr-empty">No products match "${input.value}"</div>`;
      } else {
        results.innerHTML = matches.map(p => `
          <a class="slr-item" href="product-details.html?id=${p.id}">
            <img src="${p.img}" alt="${p.name}">
            <div style="flex:1">
              <div class="name">${p.name}</div>
              <div class="price">${money(p.price)}</div>
            </div>
          </a>`).join('');
      }
      results.classList.add('show');
    });

    input.addEventListener('keydown', e => {
      if(e.key === 'Enter'){
        e.preventDefault();
        window.location.href = `products.html?q=${encodeURIComponent(input.value.trim())}`;
      }
    });

    document.addEventListener('click', e => {
      if(!input.closest('.header-search').contains(e.target)) results.classList.remove('show');
    });
  });

  // if products page loaded with ?q= param, push into search box + filter state
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if(q){
    const psi = document.getElementById('productSearchInput');
    if(psi){ psi.value = q; psi.dispatchEvent(new Event('input')); }
  }
});
