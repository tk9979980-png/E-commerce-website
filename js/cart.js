/* ==========================================================================
   LUMEN — Cart, Wishlist, Checkout, Orders
   ========================================================================== */

const CART_KEY = 'lumen_cart';
const WISH_KEY = 'lumen_wishlist';

function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateHeaderCounts(); }
function getWishlist(){ return JSON.parse(localStorage.getItem(WISH_KEY) || '[]'); }
function saveWishlist(w){ localStorage.setItem(WISH_KEY, JSON.stringify(w)); updateHeaderCounts(); }
function isWished(id){ return getWishlist().includes(id); }

function addToCart(id, qty=1, opts={}){
  const cart = getCart();
  const existing = cart.find(c=>c.id===id && JSON.stringify(c.opts||{})===JSON.stringify(opts));
  if(existing){ existing.qty += qty; }
  else { cart.push({ id, qty, opts }); }
  saveCart(cart);
  const p = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(x=>x.id===id) : null;
  showToast(`${p ? p.name : 'Product'} added to cart`, 'success');
  if(document.getElementById('cartItemsWrap')) renderCartPage();
}

function removeFromCart(id){
  saveCart(getCart().filter(c=>c.id!==id));
  showToast('Item removed from cart', 'error');
  if(document.getElementById('cartItemsWrap')) renderCartPage();
}

function updateCartQty(id, qty){
  const cart = getCart();
  const item = cart.find(c=>c.id===id);
  if(item){ item.qty = Math.max(1, qty); saveCart(cart); }
  if(document.getElementById('cartItemsWrap')) renderCartPage();
}

function toggleWishlist(id, btn){
  let w = getWishlist();
  const p = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(x=>x.id===id) : null;
  if(w.includes(id)){
    w = w.filter(x=>x!==id);
    showToast(`${p ? p.name : 'Item'} removed from wishlist`);
  } else {
    w.push(id);
    showToast(`${p ? p.name : 'Item'} added to wishlist`, 'success');
  }
  saveWishlist(w);
  if(btn){
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if(icon){
      const active = btn.classList.contains('active');
      icon.className = active ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      icon.style.color = active ? 'var(--danger)' : '';
    }
  }
}

function updateHeaderCounts(){
  const cartCount = getCart().reduce((sum,c)=>sum+c.qty,0);
  const wishCount = getWishlist().length;
  document.querySelectorAll('.cart-count').forEach(el=>{ el.textContent = cartCount; el.style.display = cartCount ? 'flex' : 'none'; });
  document.querySelectorAll('.wish-count').forEach(el=>{ el.textContent = wishCount; el.style.display = wishCount ? 'flex' : 'none'; });
}

/* ---------------- Cart Page ---------------- */
const SHIPPING_FLAT = 8.99;
const TAX_RATE = 0.07;
let appliedCoupon = null;

function renderCartPage(){
  const wrap = document.getElementById('cartItemsWrap');
  const cart = getCart();
  const cartLayout = document.getElementById('cartLayout');
  const emptyState = document.getElementById('cartEmptyState');

  if(!cart.length){
    if(cartLayout) cartLayout.style.display='none';
    if(emptyState) emptyState.style.display='block';
    return;
  }
  if(cartLayout) cartLayout.style.display='grid';
  if(emptyState) emptyState.style.display='none';

  let subtotal = 0;
  wrap.innerHTML = cart.map(c=>{
    const p = PRODUCTS.find(x=>x.id===c.id);
    if(!p) return '';
    const lineTotal = p.price * c.qty;
    subtotal += lineTotal;
    return `
    <div class="cart-item">
      <img src="${p.img}" alt="${p.name}">
      <div>
        <div class="ci-title">${p.name}</div>
        <div class="ci-meta">${p.cat} · ${money(p.price)} each</div>
        <div class="qty-selector mt-2" style="margin-top:.6rem">
          <button onclick="updateCartQty('${p.id}', ${c.qty-1})" aria-label="Decrease quantity">−</button>
          <input type="text" readonly value="${c.qty}">
          <button onclick="updateCartQty('${p.id}', ${c.qty+1})" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="ci-right">
        <span class="mono" style="font-weight:700">${money(lineTotal)}</span>
        <button class="btn-danger btn-sm" onclick="removeFromCart('${p.id}')"><i class="fa-regular fa-trash-can"></i> Remove</button>
      </div>
    </div>`;
  }).join('');

  renderSummary(subtotal, 'summaryCard');
}

function renderSummary(subtotal, targetId){
  const target = document.getElementById(targetId);
  if(!target) return;
  const discount = appliedCoupon ? subtotal * appliedCoupon.rate : 0;
  const taxable = subtotal - discount;
  const tax = taxable * TAX_RATE;
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : SHIPPING_FLAT;
  const total = taxable + tax + shipping;

  target.querySelector('.sum-subtotal').textContent = money(subtotal);
  target.querySelector('.sum-shipping').textContent = shipping === 0 ? 'Free' : money(shipping);
  target.querySelector('.sum-tax').textContent = money(tax);
  target.querySelector('.sum-total').textContent = money(total);
  const discEl = target.querySelector('.sum-discount-row');
  if(discEl){
    if(discount > 0){ discEl.style.display='flex'; target.querySelector('.sum-discount').textContent = '−' + money(discount); }
    else discEl.style.display='none';
  }
  return total;
}

function applyCoupon(){
  const input = document.getElementById('couponInput');
  const msg = document.getElementById('couponMsg');
  const code = input.value.trim().toUpperCase();
  const valid = { 'LUMEN10': 0.10, 'WELCOME15': 0.15 };
  if(valid[code]){
    appliedCoupon = { code, rate: valid[code] };
    msg.textContent = `Coupon "${code}" applied — ${valid[code]*100}% off.`;
    msg.style.color = 'var(--success)';
    showToast('Coupon applied successfully', 'success');
  } else {
    appliedCoupon = null;
    msg.textContent = 'Invalid or expired coupon code.';
    msg.style.color = 'var(--danger)';
  }
  renderCartPage();
}

/* ---------------- Checkout Page ---------------- */
function initCheckoutPage(){
  const wrap = document.getElementById('checkoutSummaryItems');
  if(!wrap) return;
  const cart = getCart();
  if(!cart.length){
    document.getElementById('checkoutLayout').innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <i class="fa-solid fa-cart-shopping"></i><h3>Your cart is empty</h3>
      <p>Add items to your cart before checking out.</p>
      <a href="products.html" class="btn btn-primary mt-2">Browse Products</a></div>`;
    return;
  }
  let subtotal = 0;
  wrap.innerHTML = cart.map(c=>{
    const p = PRODUCTS.find(x=>x.id===c.id);
    subtotal += p.price * c.qty;
    return `<div class="order-summary-mini">
      <img src="${p.img}" alt="${p.name}">
      <div style="flex:1">
        <div style="font-size:.88rem;font-weight:600">${p.name}</div>
        <div style="font-size:.78rem;color:var(--text-muted)">Qty ${c.qty}</div>
      </div>
      <div class="mono">${money(p.price*c.qty)}</div>
    </div>`;
  }).join('');
  renderSummary(subtotal, 'checkoutSummaryCard');

  document.querySelectorAll('.pay-option').forEach(opt=>{
    opt.addEventListener('click', ()=>{
      document.querySelectorAll('.pay-option').forEach(o=>o.classList.remove('active'));
      opt.classList.add('active');
      opt.querySelector('input[type=radio]').checked = true;
    });
  });

  document.getElementById('checkoutForm')?.addEventListener('submit', e=>{
    e.preventDefault();
    if(!validateCheckoutForm()) return;
    saveCart([]);
    showToast('Order placed successfully!', 'success');
    setTimeout(()=>{ window.location.href = 'orders.html'; }, 900);
  });
}

function validateCheckoutForm(){
  let valid = true;
  document.querySelectorAll('#checkoutForm [required]').forEach(field=>{
    const group = field.closest('.form-group');
    let ok = field.value.trim().length > 0;
    if(field.type === 'email' && ok) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
    if(field.type === 'tel' && ok) ok = /^[\d\s+()-]{7,}$/.test(field.value);
    if(!ok){ valid = false; group.classList.add('invalid'); }
    else { group.classList.remove('invalid'); }
  });
  if(!valid) showToast('Please fix the highlighted fields', 'error');
  return valid;
}

/* ---------------- Orders Page (demo data) ---------------- */
const DEMO_ORDERS = [
  { id:'LUM-88231', date:'2026-06-28', total:238.50, payment:'Paid', delivery:'delivered', items:['p01','p08'], eta:'Delivered Jul 02, 2026' },
  { id:'LUM-88190', date:'2026-06-20', total:329.00, payment:'Paid', delivery:'transit', items:['p02'], eta:'Arriving Jul 09, 2026' },
  { id:'LUM-88104', date:'2026-06-10', total:112.00, payment:'Paid', delivery:'processing', items:['p03'], eta:'Estimated Jul 12, 2026' },
  { id:'LUM-87950', date:'2026-05-22', total:159.00, payment:'Refunded', delivery:'cancelled', items:['p04'], eta:'Cancelled' },
];
const STEP_MAP = { processing:1, transit:2, delivered:3 };
const STATUS_LABEL = { delivered:'Delivered', transit:'In Transit', processing:'Processing', cancelled:'Cancelled' };

function renderOrdersPage(){
  const wrap = document.getElementById('ordersWrap');
  if(!wrap) return;
  wrap.innerHTML = DEMO_ORDERS.map(o=>{
    const items = o.items.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
    const step = STEP_MAP[o.delivery] || 0;
    const isCancelled = o.delivery === 'cancelled';
    return `
    <div class="order-card">
      <div class="order-card-head">
        <div>
          <div class="order-id">${o.id}</div>
          <div style="font-size:.8rem;color:var(--text-muted)">Placed on ${new Date(o.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</div>
        </div>
        <div style="display:flex;gap:.6rem;align-items:center;flex-wrap:wrap">
          <span class="status-pill status-${o.delivery}">${STATUS_LABEL[o.delivery]}</span>
          <span class="mono" style="font-weight:700">${money(o.total)}</span>
        </div>
      </div>
      <div class="order-products">
        ${items.map(p=>`<img src="${p.img}" alt="${p.name}" title="${p.name}">`).join('')}
        <span style="font-size:.85rem;color:var(--text-muted);margin-left:.6rem">${items.map(p=>p.name).join(', ')}</span>
      </div>
      ${!isCancelled ? `
      <div class="track-progress">
        <div class="track-step ${step>=1?'done':''}"><span class="track-dot"><i class="fa-solid fa-box"></i></span><span class="track-label">Processing</span></div>
        <div class="track-step ${step>=2?'done':''}"><span class="track-dot"><i class="fa-solid fa-truck"></i></span><span class="track-label">In Transit</span></div>
        <div class="track-step ${step>=3?'done':''}"><span class="track-dot"><i class="fa-solid fa-house"></i></span><span class="track-label">Delivered</span></div>
      </div>
      <div style="font-size:.8rem;color:var(--text-muted)">${o.eta}</div>` : `<div style="font-size:.85rem;color:var(--danger)">This order was cancelled and refunded.</div>`}
      <div class="order-actions">
        <button class="btn btn-ghost btn-sm" onclick="showToast('Opening order ${o.id} details')"><i class="fa-regular fa-eye"></i> View Details</button>
        <button class="btn btn-ghost btn-sm" onclick="showToast('Downloading invoice for ${o.id}')"><i class="fa-solid fa-file-arrow-down"></i> Download Invoice</button>
        ${o.delivery==='processing' ? `<button class="btn btn-danger btn-sm" onclick="showToast('Order ${o.id} cancelled','error'); this.closest('.order-actions').querySelectorAll('button').forEach(b=>b.disabled=true)"><i class="fa-solid fa-ban"></i> Cancel Order</button>` : ''}
      </div>
    </div>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  updateHeaderCounts();
  renderCartPage();
  initCheckoutPage();
  renderOrdersPage();
  document.getElementById('applyCouponBtn')?.addEventListener('click', applyCoupon);
});
