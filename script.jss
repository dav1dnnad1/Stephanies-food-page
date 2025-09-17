// FILE: script.js

// Basic JS for ordering, form handling and small interactions
(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // WhatsApp number - edit to the vendor's number
  const WA_NUMBER = '2348010000000';

  function openWhatsApp(message){
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${WA_NUMBER}?text=${encoded}`;
    window.open(url, '_blank');
  }

  // Top buttons
  document.getElementById('orderTop')?.addEventListener('click', ()=>{
    openWhatsApp('Hi, I want to order. Can you please help?');
  });
  document.getElementById('orderHero')?.addEventListener('click', ()=>{
    openWhatsApp('Hi! I want to place an order:');
  });

  // Order buttons on menu
  document.querySelectorAll('.order-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const item = btn.getAttribute('data-item') || 'Menu Item';
      const qty = prompt(`How many of "${item}" would you like?`, '1');
      if(qty===null) return;
      const message = `Order: ${item} x${qty} -- Please deliver to [your address] -- Name: [Your name]`;
      openWhatsApp(message);
    });
  });

  // contact form - email fallback and WhatsApp option
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', function(e){
    e.preventDefault();
    const name = this.name.value.trim();
    const email = this.email.value.trim();
    const message = this.message.value.trim();
    if(!name || !email || !message){
      alert('Please fill all fields');
      return;
    }
    // open mailto as a basic backend-free contact
    const subject = encodeURIComponent('Contact from SavorNaija website');
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:hello@savornaija.ng?subject=${subject}&body=${body}`;
  });

  // small progressive enhancement: lazy load images if IntersectionObserver available
  if('IntersectionObserver' in window){
    const imgs = document.querySelectorAll('img[loading="lazy"]');
    const io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          const img = e.target;
          if(img.dataset.src){ img.src = img.dataset.src; }
          io.unobserve(img);
        }
      });
    },{rootMargin:'200px'});
    imgs.forEach(i=>io.observe(i));
  }

})();