const WHATSAPP_NUMBER = "923134388228";

// Curated Footwear Catalog
const products = [
  {
    id: 1,
    name: "Khyber Heritage Peshawari",
    category: "peshawari",
    categoryLabel: "Peshawari Chappal",
    price: 8500,
    tag: "Flagship Icon",
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=80",
    desc: "Hand-cut full-grain obsidian leather Peshawari featuring brass buckle hardware and double-stitched comfort sole."
  },
  {
    id: 2,
    name: "Nawab Espresso Cross-Strap",
    category: "sandals",
    categoryLabel: "Leather Sandals",
    price: 7800,
    tag: "Best Seller",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    desc: "Deep espresso calfskin sandal with contoured arch support and breathable hand-burnished leather lining."
  },
  {
    id: 3,
    name: "Sovereign Tassel Slip-On",
    category: "slipons",
    categoryLabel: "Formal Slip-Ons",
    price: 11500,
    tag: "Executive",
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80",
    desc: "Sleek formal slip-on sculpted on a tapered European last with hand-braided tassels and matte finish."
  },
  {
    id: 4,
    name: "Saddle Tan Artisan Sandal",
    category: "sandals",
    categoryLabel: "Leather Sandals",
    price: 7400,
    tag: "New Arrival",
    image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=800&q=80",
    desc: "Warm saddle-tan vegetable-tanned straps paired with a cushioned dark espresso footbed."
  },
  {
    id: 5,
    name: "Zardoz Black Peshawari",
    category: "peshawari",
    categoryLabel: "Peshawari Chappal",
    price: 9200,
    tag: "Limited Drop",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
    desc: "Matte black heritage chappal crafted with reinforced toe caps and subtle tonal stitching for festive or daily wear."
  },
  {
    id: 6,
    name: "The Minimalist Monk Mule",
    category: "slipons",
    categoryLabel: "Formal Slip-Ons",
    price: 10800,
    tag: "Gallery Pick",
    image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=800&q=80",
    desc: "Architectural backless dress loafer finished in rich walnut leather with brushed gunmetal buckle."
  }
];

// Promotional Video Reel Campaigns (3-Scene Interactive Commercial Films)
const promoFilms = [
  {
    scenes: [
      {
        image: "model-dress-pant.jpg",
        fallback: "image_e44f0635.jpg",
        kicker: "LOOKBOOK FILM 01 • SCENE 01",
        headline: "Tailored Dress Pants × Espresso Leather",
        subline: "Asad Javed steps into the Virsa Flagship wearing charcoal dress trousers & Minimalist Monk Mules.",
        productId: 6
      },
      {
        image: "image_e44f0635.jpg",
        fallback: "model-dress-pant.jpg",
        kicker: "LOOKBOOK FILM 01 • SCENE 02",
        headline: "Boardroom Authority",
        subline: "Tapered European lasts engineered to pair seamlessly with navy and charcoal suiting.",
        productId: 3
      },
      {
        image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=800&q=80",
        fallback: "model-dress-pant.jpg",
        kicker: "LOOKBOOK FILM 01 • SCENE 03",
        headline: "Hand-Burnished Walnut Finish",
        subline: "Open-parcel Cash on Delivery across Pakistan with 7-day size exchange.",
        productId: 6
      }
    ]
  },
  {
    scenes: [
      {
        image: "asad-javed.jpg.png",
        fallback: "f21a1bcc-940f-4e60-95a8-0ed0fb5fdf70.webp",
        kicker: "HERITAGE REEL • SCENE 01",
        headline: "From Raw Hide To Royal Step",
        subline: "Classic charcoal waistcoat styling elevated by full-grain Khyber Peshawari craftsmanship.",
        productId: 1
      },
      {
        image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=80",
        fallback: "asad-javed.jpg.png",
        kicker: "HERITAGE REEL • SCENE 02",
        headline: "Double-Stitched Endurance",
        subline: "Seasoned cowhide uppers paired with high-density cushioned footbeds.",
        productId: 1
      },
      {
        image: "f21a1bcc-940f-4e60-95a8-0ed0fb5fdf70.webp",
        fallback: "asad-javed.jpg.png",
        kicker: "HERITAGE REEL • SCENE 03",
        headline: "Where Every Step Tells A Story",
        subline: "Order directly via WhatsApp for priority dispatch.",
        productId: 1
      }
    ]
  },
  {
    scenes: [
      {
        image: "f21a1bcc-940f-4e60-95a8-0ed0fb5fdf70.webp",
        fallback: "asad-javed.jpg.png",
        kicker: "COMMERCIAL AD • SCENE 01",
        headline: "Evening & Festive Capsule",
        subline: "Matte black heritage silhouettes designed for weddings and formal receptions.",
        productId: 5
      },
      {
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
        fallback: "f21a1bcc-940f-4e60-95a8-0ed0fb5fdf70.webp",
        kicker: "COMMERCIAL AD • SCENE 02",
        headline: "Zardoz Matte Black Peshawari",
        subline: "Reinforced toe structure with tonal artisanal stitching.",
        productId: 5
      },
      {
        image: "model-dress-pant.jpg",
        fallback: "image_e44f0635.jpg",
        kicker: "COMMERCIAL AD • SCENE 03",
        headline: "Claim Your Pair Today",
        subline: "Complimentary nationwide shipping on orders above PKR 8,000.",
        productId: 5
      }
    ]
  }
];

let cart = [];
let selectedProduct = null;
let selectedSize = "41";

let activeFilmIndex = 0;
let activeSceneIndex = 0;
let cinemaTimer = null;

const htmlEl = document.documentElement;
const preloader = document.getElementById("preloader");
const navbar = document.getElementById("navbar");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

const productGrid = document.getElementById("productGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartTrigger = document.getElementById("cartTrigger");
const closeCart = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const toast = document.getElementById("toast");

const promoPlayerModal = document.getElementById("promoPlayerModal");
const closePromoModal = document.getElementById("closePromoModal");

// 1. Luxury Preloader Curtain Reveal
window.addEventListener("load", () => {
  setTimeout(() => {
    if (preloader) preloader.classList.add("hidden");
  }, 850);
});

// 2. Scroll-Triggered Reveal Animations (IntersectionObserver)
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document
  .querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-scale")
  .forEach((el) => revealObserver.observe(el));

// 3. Subtle Navbar Shrink on Scroll
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// 4. Theme Switcher (Light & Dark Mode)
function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem("virsa-theme", theme);
  if (theme === "dark") {
    themeIcon.textContent = "☀";
    themeLabel.textContent = "LIGHT";
  } else {
    themeIcon.textContent = "☾";
    themeLabel.textContent = "DARK";
  }
}

const savedTheme = localStorage.getItem("virsa-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = htmlEl.getAttribute("data-theme");
  applyTheme(current === "light" ? "dark" : "light");
});

// Format PKR Currency
function formatPKR(amount) {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

// 5. Render Floating Shelf Product Cards with Staggered Transitions
function renderProducts(filter = "all") {
  const filtered =
    filter === "all"
      ? products
      : products.filter((item) => item.category === filter);

  productGrid.innerHTML = filtered
    .map(
      (item, index) => `
      <article class="rack-card" style="--stagger: ${index * 0.08}s;">
        <div class="rack-img-box" onclick="openProductModal(${item.id})">
          <span class="rack-tag">${item.tag}</span>
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="shelf-ledge"></div>
        <div class="rack-info">
          <span class="rack-cat">${item.categoryLabel}</span>
          <h3 class="rack-title">${item.name}</h3>
          <div class="rack-bottom">
            <span class="rack-price">${formatPKR(item.price)}</span>
            <button class="quick-add-btn" onclick="openProductModal(${item.id})">Select Size</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Filter Button Logic
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
});

// 6. Interactive Promotional Cinema Player Logic
window.openPromoPlayer = function (filmIndex) {
  activeFilmIndex = filmIndex;
  activeSceneIndex = 0;
  promoPlayerModal.classList.add("open");
  renderCinemaScene();
};

function renderCinemaScene() {
  clearInterval(cinemaTimer);
  const film = promoFilms[activeFilmIndex];
  const scene = film.scenes[activeSceneIndex];

  const cinemaImg = document.getElementById("cinemaImg");
  cinemaImg.src = scene.image;
  cinemaImg.onerror = function () {
    this.src = scene.fallback;
  };

  // Restart Ken Burns motion
  cinemaImg.classList.remove("cinema-ken-burns");
  void cinemaImg.offsetWidth;
  cinemaImg.classList.add("cinema-ken-burns");

  document.getElementById("cinemaSceneBadge").textContent = `SCENE 0${activeSceneIndex + 1} / 0${film.scenes.length}`;
  document.getElementById("cinemaKicker").textContent = scene.kicker;
  document.getElementById("cinemaHeadline").textContent = scene.headline;
  document.getElementById("cinemaSubline").textContent = scene.subline;

  document.getElementById("cinemaOrderBtn").onclick = () => {
    closePromoPlayer();
    openProductModal(scene.productId);
  };

  // Progress bar animation across 3 scenes
  for (let i = 0; i < 3; i++) {
    const fill = document.getElementById(`cFill${i}`);
    fill.style.transition = "none";
    fill.style.width = i < activeSceneIndex ? "100%" : "0%";
  }

  let progress = 0;
  cinemaTimer = setInterval(() => {
    progress += 2;
    const activeFill = document.getElementById(`cFill${activeSceneIndex}`);
    if (activeFill) {
      activeFill.style.transition = "width 0.1s linear";
      activeFill.style.width = `${progress}%`;
    }
    if (progress >= 100) {
      nextCinemaScene();
    }
  }, 100);
}

function nextCinemaScene() {
  const film = promoFilms[activeFilmIndex];
  activeSceneIndex = (activeSceneIndex + 1) % film.scenes.length;
  renderCinemaScene();
}

function closePromoPlayer() {
  clearInterval(cinemaTimer);
  promoPlayerModal.classList.remove("open");
}

document.getElementById("cinemaNextBtn").addEventListener("click", nextCinemaScene);
closePromoModal.addEventListener("click", closePromoPlayer);
promoPlayerModal.addEventListener("click", (e) => {
  if (e.target === promoPlayerModal) closePromoPlayer();
});

// 7. Quick View / Size Modal
window.openProductModal = function (id) {
  selectedProduct = products.find((p) => p.id === id);
  if (!selectedProduct) return;

  document.getElementById("modalImg").src = selectedProduct.image;
  document.getElementById("modalImg").alt = selectedProduct.name;
  document.getElementById("modalCategory").textContent = selectedProduct.categoryLabel;
  document.getElementById("modalTitle").textContent = selectedProduct.name;
  document.getElementById("modalPrice").textContent = formatPKR(selectedProduct.price);
  document.getElementById("modalDesc").textContent = selectedProduct.desc;

  productModal.classList.add("open");
};

closeModal.addEventListener("click", () => {
  productModal.classList.remove("open");
});

productModal.addEventListener("click", (e) => {
  if (e.target === productModal) productModal.classList.remove("open");
});

// Size Selection
document.querySelectorAll(".size-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedSize = btn.textContent;
  });
});

// Add to Cart from Modal
document.getElementById("modalAddToCart").addEventListener("click", () => {
  if (!selectedProduct) return;

  const existingIndex = cart.findIndex(
    (item) => item.id === selectedProduct.id && item.size === selectedSize
  );

  if (existingIndex > -1) {
    cart[existingIndex].qty += 1;
  } else {
    cart.push({
      ...selectedProduct,
      size: selectedSize,
      qty: 1
    });
  }

  updateCartUI();
  cartCount.classList.remove("bump");
  void cartCount.offsetWidth;
  cartCount.classList.add("bump");

  productModal.classList.remove("open");
  showToast(`${selectedProduct.name} (Size ${selectedSize}) added to bag`);
});

// Direct Order on WhatsApp from Modal
document.getElementById("modalDirectWhatsApp").addEventListener("click", () => {
  if (!selectedProduct) return;
  const msg = `Assalam-o-Alaikum VIRSA! I would like to order:\n• Product: ${selectedProduct.name}\n• Size: EU ${selectedSize}\n• Price: ${formatPKR(selectedProduct.price)}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Update Shopping Bag Drawer
function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartSubtotal.textContent = formatPKR(totalAmount);

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-bag">Your Virsa bag is currently empty.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>Size: EU ${item.size} &bull; Qty: ${item.qty}</p>
          <p><strong>${formatPKR(item.price * item.qty)}</strong></p>
          <button class="remove-item" onclick="removeCartItem(${index})">Remove</button>
        </div>
      </div>
    `
    )
    .join("");
}

window.removeCartItem = function (index) {
  cart.splice(index, 1);
  updateCartUI();
};

// Drawer Controls
function toggleCart(open) {
  cartDrawer.classList.toggle("open", open);
  cartBackdrop.classList.toggle("open", open);
}

cartTrigger.addEventListener("click", () => toggleCart(true));
closeCart.addEventListener("click", () => toggleCart(false));
cartBackdrop.addEventListener("click", () => toggleCart(false));

// Complete Bag Order on WhatsApp
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Add a pair from the rack first");
    return;
  }

  const lines = cart.map(
    (item, i) => `${i + 1}. ${item.name} (Size EU ${item.size}) x${item.qty} — ${formatPKR(item.price * item.qty)}`
  );
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const fullMessage = `Assalam-o-Alaikum VIRSA! I want to place the following order:\n\n${lines.join("\n")}\n\nTotal: ${formatPKR(totalAmount)}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`, "_blank");
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  showToast("Welcome to the Virsa Private Circle");
});

// Mobile Menu Toggle
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

// Toast Helper
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// Initialize Rack
renderProducts();