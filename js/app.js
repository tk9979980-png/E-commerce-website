/* ==========================================================================
   LUMEN — Global App Behaviors
   ========================================================================== */

/* ---------------- Theme (light/dark) ---------------- */
(function initTheme(){
  const saved = localStorage.getItem('lumen_theme');
  const preferred = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', preferred);
})();

function toggleTheme(){
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('lumen_theme', next);
}

/* ---------------- Toasts ---------------- */
function showToast(message, type='info'){
  let wrap = document.querySelector('.toast-wrap');
  if(!wrap){
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    document.body.appendChild(wrap);
  }
  const toast = document.createElement('div');
  toast.className = 'toast' + (type==='error' ? ' error' : '');
  const icon = type === 'error' ? 'fa-circle-exclamation' : type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
  toast.innerHTML = `<i class="fa-solid ${icon}" style="color:${type==='error'?'var(--danger)':'var(--accent)'}"></i><span>${message}</span>`;
  wrap.appendChild(toast);
  setTimeout(()=>{ toast.style.opacity='0'; toast.style.transform='translateX(30px)'; setTimeout(()=>toast.remove(), 300); }, 3000);
}

/* ---------------- Mobile nav ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const panel = document.querySelector('.mobile-nav-panel');
  hamburger?.addEventListener('click', () => panel?.classList.add('open'));
  document.querySelector('.mnp-close')?.addEventListener('click', () => panel?.classList.remove('open'));
  panel?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => panel.classList.remove('open')));

  /* Back to top */
  const btt = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 500) btt?.classList.add('show'); else btt?.classList.remove('show');
  });
  btt?.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

  /* Newsletter */
  document.querySelectorAll('.newsletter-form').forEach(form=>{
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input');
      if(input && input.value.trim()){
        showToast('Subscribed! Check your inbox for a welcome offer.', 'success');
        form.reset();
      }
    });
  });

  /* Contact form validation */
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    contactForm.querySelectorAll('[required]').forEach(field=>{
      const group = field.closest('.form-group');
      let ok = field.value.trim().length > 0;
      if(field.type === 'email' && ok) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
      if(!ok){ valid = false; group.classList.add('invalid'); } else group.classList.remove('invalid');
    });
    if(valid){ showToast('Message sent! We\'ll reply within 24 hours.', 'success'); contactForm.reset(); }
    else showToast('Please fill out all required fields correctly', 'error');
  });

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(item=>{
    item.querySelector('.faq-q')?.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(f=>f.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });

  /* Tabs (product details) */
  document.querySelectorAll('.tab-btn').forEach(btn=>{
    btn.addEventListener('click', () => {
      const group = btn.closest('.tabs-wrap');
      group.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
      group.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
      btn.classList.add('active');
      group.querySelector('#' + btn.dataset.tab).classList.add('active');
    });
  });

  /* Modal overlay close on outside click */
  document.querySelectorAll('.modal-overlay').forEach(overlay=>{
    overlay.addEventListener('click', e => { if(e.target === overlay) overlay.classList.remove('open'); });
  });

  /* Blog search */
  document.getElementById('blogSearchInput')?.addEventListener('input', e=>{
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.blog-card').forEach(card=>{
      card.style.display = card.dataset.title.toLowerCase().includes(q) ? '' : 'none';
    });
  });
  document.querySelectorAll('.blog-cats a').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      document.querySelectorAll('.blog-cats a').forEach(x=>x.classList.remove('active'));
      a.classList.add('active');
      const cat = a.dataset.cat;
      document.querySelectorAll('.blog-card').forEach(card=>{
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    });
  });

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); } });
    }, { threshold:0.1 });
    revealEls.forEach(el=>io.observe(el));
  } else {
    revealEls.forEach(el=>el.classList.add('in'));
  }

  /* Flash sale countdown */
  const countdown = document.querySelector('.countdown');
  if(countdown){
    const end = new Date().getTime() + (1000*60*60*26); // 26h demo window
    function tick(){
      const now = new Date().getTime();
      let diff = Math.max(0, end - now);
      const h = String(Math.floor(diff/3600000)).padStart(2,'0');
      const m = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
      const s = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
      countdown.querySelector('.cd-h').textContent = h;
      countdown.querySelector('.cd-m').textContent = m;
      countdown.querySelector('.cd-s').textContent = s;
    }
    tick();
    setInterval(tick, 1000);
  }
});
