document.addEventListener('DOMContentLoaded', () => {

  // ── HAMBURGER MENU ──
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  window.closeMobile = function () {
    mobileMenu.classList.remove('open');
  };

  // ── CONTACT FORM SUBMIT ──
  const contactForm = document.getElementById('contactForm');
  const formMsg     = document.getElementById('form-msg');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMsg.style.display = 'block';
    contactForm.reset();
    setTimeout(() => { formMsg.style.display = 'none'; }, 4000);
  });

  // ── SCROLL TO TOP ──
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── FADE IN ON SCROLL ──
  const fadeElements = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  fadeElements.forEach(el => observer.observe(el));

  // ── CART SYSTEM ──
  let cartCount = 0;
  let cartItems = [];

  // Create cart button in navbar
  const nav = document.querySelector('nav');
  const cartBtn = document.createElement('div');
  cartBtn.className = 'cart-btn';
  cartBtn.id = 'cartBtn';
  cartBtn.innerHTML = `🛒 <span class="cart-count" id="cartCount">0</span>`;
  nav.appendChild(cartBtn);

  // Create toast
  const toast = document.createElement('div');
  toast.className = 'cart-toast';
  toast.id = 'cartToast';
  document.body.appendChild(toast);

  // Create cart modal
  const modal = document.createElement('div');
  modal.className = 'cart-modal';
  modal.id = 'cartModal';
  modal.innerHTML = `
    <div class="cart-modal-box">
      <div class="cart-modal-header">
        <h3>🛒 Your Order</h3>
        <button class="cart-close" id="cartClose">✕</button>
      </div>
      <div class="cart-modal-body" id="cartBody">
        <p class="cart-empty">No items added yet.</p>
      </div>
      <div class="cart-modal-footer" id="cartFooter" style="display:none;">
        <div class="cart-total" id="cartTotal"></div>
        <p class="cart-call">📞 Call to Order: <strong>+92 300 1234567</strong></p>
        <button class="btn btn-full" onclick="alert('Thank you! We will call you shortly to confirm your order. 🍔')">
          Confirm Order
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // Open modal on cart click
  cartBtn.addEventListener('click', () => {
    modal.classList.add('open');
    renderCart();
  });

  // Close modal
  document.getElementById('cartClose').addEventListener('click', () => {
    modal.classList.remove('open');
  });

  // Close on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  // Render cart items
  function renderCart() {
    const body   = document.getElementById('cartBody');
    const footer = document.getElementById('cartFooter');
    const total  = document.getElementById('cartTotal');

    if (cartItems.length === 0) {
      body.innerHTML = '<p class="cart-empty">No items added yet.</p>';
      footer.style.display = 'none';
      return;
    }

    body.innerHTML = cartItems.map((item, i) => `
      <div class="cart-item">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">${item.price}</span>
        <button class="cart-remove" onclick="removeItem(${i})">✕</button>
      </div>
    `).join('');

    // Calculate total
    const totalAmount = cartItems.reduce((sum, item) => {
      const num = parseInt(item.price.replace(/[^0-9]/g, ''));
      return sum + num;
    }, 0);

    total.textContent = `Total: RS. ${totalAmount.toLocaleString()}`;
    footer.style.display = 'block';
  }

  // Remove item from cart
  window.removeItem = function(index) {
    cartItems.splice(index, 1);
    cartCount--;
    document.getElementById('cartCount').textContent = cartCount;
    renderCart();
  };

  // Handle + button clicks
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-btn')) {
      const card      = e.target.closest('.menu-card');
      const itemName  = card.querySelector('.card-name').textContent;
      const itemPrice = card.querySelector('.card-price').textContent;

      // Add to cart array
      cartItems.push({ name: itemName, price: itemPrice });
      cartCount++;
      document.getElementById('cartCount').textContent = cartCount;

      // Animate button
      e.target.textContent = '✓';
      e.target.style.background = '#22c55e';
      setTimeout(() => {
        e.target.textContent = '+';
        e.target.style.background = '';
      }, 800);

      // Show toast
      showToast(`✅ ${itemName} added!`);
    }
  });

  function showToast(message) {
    const t = document.getElementById('cartToast');
    t.textContent = message;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
  }

});