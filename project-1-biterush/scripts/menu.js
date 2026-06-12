const menuItems = [
  // BURGERS
  {
    cat: 'burger',
    image: '../assets/images/burger-classic.jpg',
    name: 'Classic Smash Burger',
    desc: 'Double smashed patty, cheddar, pickles, special sauce.',
    price: 'RS. 420',
    badge: 'Bestseller'
  },
  {
    cat: 'burger',
    image: '../assets/images/burger-spicy.jpg',
    name: 'Spicy Inferno Burger',
    desc: 'Jalapeños, sriracha mayo, pepper jack cheese, crispy onions.',
    price: 'RS. 480',
    badge: 'Spicy 🌶️'
  },
  {
    cat: 'burger',
    image: '../assets/images/burger-bbq.jpg',
    name: 'BBQ Bacon Stack',
    desc: 'Smoky BBQ sauce, bacon strips, caramelized onions.',
    price: 'RS. 550',
    badge: ''
  },
  {
    cat: 'burger',
    image: '../assets/images/burger-chicken.jpg',
    name: 'Crispy Chicken Burger',
    desc: 'Fried chicken fillet, coleslaw, honey mustard.',
    price: 'RS. 400',
    badge: 'New'
  },

  // FRIES
  {
    cat: 'fries',
    image: '../assets/images/fries-classic.jpg',
    name: 'Classic Salted Fries',
    desc: 'Golden crispy fries with sea salt.',
    price: 'RS. 180',
    badge: ''
  },
  {
    cat: 'fries',
    image: '../assets/images/fries-cheese.png',
    name: 'Loaded Cheese Fries',
    desc: 'Drizzled with cheddar sauce and jalapeños.',
    price: 'RS. 280',
    badge: 'Fan Fav'
  },
  {
    cat: 'fries',
    image: '../assets/images/fries-masala.png',
    name: 'Masala Fries',
    desc: 'Desi spice blend tossed fries with mint chutney.',
    price: 'RS. 220',
    badge: ''
  },

  // WRAPS
  {
    cat: 'wrap',
    image: '../assets/images/wrap-chicken.png',
    name: 'Crispy Chicken Wrap',
    desc: 'Fried chicken, lettuce, tomato, garlic mayo.',
    price: 'RS. 350',
    badge: 'Popular'
  },
  {
    cat: 'wrap',
    image: '../assets/images/wrap-bbq-beef.png',
    name: 'BBQ Beef Wrap',
    desc: 'Shredded beef, BBQ sauce, cheddar, pickled onions.',
    price: 'RS. 400',
    badge: ''
  },
  {
    cat: 'wrap',
    image: '../assets/images/wrap-veggie.png',
    name: 'Veggie Crunch Wrap',
    desc: 'Grilled veggies, hummus, rocket leaves, feta.',
    price: 'RS. 300',
    badge: 'Veg'
  },

  // SHAKES
  {
    cat: 'shake',
    image: '../assets/images/shake-chocolate.png',
    name: 'Chocolate Shake',
    desc: 'Rich Belgian chocolate blended to perfection.',
    price: 'RS. 280',
    badge: ''
  },
  {
    cat: 'shake',
    image: '../assets/images/shake-strawberry.png',
    name: 'Strawberry Bliss Shake',
    desc: 'Fresh strawberries, vanilla ice cream, milk.',
    price: 'RS. 280',
    badge: 'New'
  },
  {
    cat: 'shake',
    image: '../assets/images/shake-oreo.png',
    name: 'Oreo Crunch Shake',
    desc: 'Crushed Oreos, cream, vanilla shake base.',
    price: 'RS. 320',
    badge: 'Fav'
  },

  // DEALS
  {
    cat: 'deal',
    image: '../assets/images/combo-rush.png',
    name: 'Rush Combo 1',
    desc: 'Classic Burger + Fries + Any Shake. Save RS.120!',
    price: 'RS. 750',
    badge: 'Best Deal'
  },
  {
    cat: 'deal',
    image: '../assets/images/combo-rush.png',
    name: 'Rush Combo 2',
    desc: 'Crispy Wrap + Loaded Fries + Shake. Save RS.100!',
    price: 'RS. 780',
    badge: 'Save 30%'
  },
  {
    cat: 'deal',
    image: '../assets/images/family-pack.png',
    name: 'Family Pack',
    desc: '4 Burgers + 2 Large Fries + 4 Drinks. Perfect for families!',
    price: 'RS. 2,200',
    badge: 'Family'
  },
];

// Build a single card's HTML
function createCard(item) {
  return `
    <div class="menu-card">
      <div class="card-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-desc">${item.desc}</div>
        <div class="card-footer">
          <span class="card-price">${item.price}</span>
          <button class="add-btn" aria-label="Add ${item.name} to order">+</button>
        </div>
      </div>
    </div>
  `;
}

// Render menu filtered by category
function filterMenu(category, clickedBtn) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  clickedBtn.classList.add('active');

  const filtered = category === 'all'
    ? menuItems
    : menuItems.filter(item => item.cat === category);

  document.getElementById('menuGrid').innerHTML = filtered.map(createCard).join('');
}

// Initial render on page load
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('menuGrid').innerHTML = menuItems.map(createCard).join('');
});
