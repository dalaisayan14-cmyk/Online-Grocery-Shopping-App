(() => {
  "use strict";

  const PRODUCTS = [
    {
      id: "tomatoes",
      name: "Fresh Red Tomatoes (Desi)",
      category: "Vegetables",
      image: "images/tomatoes.jpg",
      rating: 4.8,
      reviewsCount: 142,
      description: "Plump, vine-ripened red tomatoes bursting with tangy-sweet flavor. Handpicked every morning from local farms — perfect for curries, salads, and homemade chutneys.",
      origin: "Hooghly Farms, West Bengal",
      shelfLife: "4–5 days",
      storage: "Cool dry place or refrigerator",
      nutrition: "Rich in Vitamin C, Lycopene & Potassium",
      variants: [
        { label: "500 g", price: 22, mrp: 28 },
        { label: "1 kg", price: 40, mrp: 52 },
        { label: "2 kg", price: 76, mrp: 100 }
      ],
      reviews: [
        { author: "Riya Banerjee", rating: 5, date: "2 days ago", text: "Super fresh and firm tomatoes. Not a single bruised piece." },
        { author: "Souvik Das", rating: 5, date: "5 days ago", text: "Great natural tang, made delicious fish curry with these." }
      ]
    },
    {
      id: "spinach",
      name: "Organic Spinach (Palak)",
      category: "Vegetables",
      image: "images/spinach.jpg",
      rating: 4.7,
      reviewsCount: 98,
      description: "Tender, deep-green organic spinach leaves washed clean and bundled fresh. Ideal for palak paneer, green smoothies, and quick garlic stir-fries.",
      origin: "Nadia Organic Collective",
      shelfLife: "2–3 days",
      storage: "Wrap in damp cloth inside fridge",
      nutrition: "High in Iron, Folate & Vitamin K",
      variants: [
        { label: "1 bunch (250 g)", price: 30, mrp: 40 },
        { label: "2 bunches (500 g)", price: 56, mrp: 78 }
      ],
      reviews: [
        { author: "Ananya Roy", rating: 5, date: "1 day ago", text: "Crisp green leaves with minimal mud. Really fresh!" }
      ]
    },
    {
      id: "potatoes",
      name: "Farm Fresh Potatoes (Aloo)",
      category: "Vegetables",
      image: "images/potatoes.jpg",
      rating: 4.6,
      reviewsCount: 215,
      description: "Everyday golden-brown potatoes with smooth skin and fluffy interior. Great for aloo posto, fries, parathas, and comforting home-style gravies.",
      origin: "Burdwan, West Bengal",
      shelfLife: "2–3 weeks",
      storage: "Store in a dark, ventilated basket",
      nutrition: "Good source of Carbs, Vitamin B6 & Fiber",
      variants: [
        { label: "1 kg", price: 35, mrp: 42 },
        { label: "2 kg", price: 66, mrp: 82 },
        { label: "5 kg", price: 158, mrp: 200 }
      ],
      reviews: [
        { author: "Arjun Sen", rating: 5, date: "3 days ago", text: "Clean potatoes, uniform size and cooks evenly." }
      ]
    },
    {
      id: "broccoli",
      name: "Fresh Green Broccoli",
      category: "Vegetables",
      image: "images/broccoli.jpg",
      rating: 4.8,
      reviewsCount: 74,
      description: "Tight, vibrant green broccoli florets harvested at peak crispness. Steam, roast with olive oil, or toss into pasta and noodles for instant nutrition.",
      origin: "Kalimpong Hills",
      shelfLife: "4–5 days",
      storage: "Refrigerate in a breathable bag",
      nutrition: "Loaded with Vitamin C, Fiber & Antioxidants",
      variants: [
        { label: "1 pc (~350 g)", price: 90, mrp: 115 },
        { label: "2 pcs (~700 g)", price: 170, mrp: 225 }
      ],
      reviews: [
        { author: "Meera Ghosh", rating: 5, date: "4 days ago", text: "Tight crisp florets, no yellowing at all." }
      ]
    },
    {
      id: "apples",
      name: "Himachal Red Apples",
      category: "Fruits",
      image: "images/apples.jpg",
      rating: 4.9,
      reviewsCount: 186,
      description: "Crisp, juicy red apples sourced straight from Himachal orchards. Naturally sweet with a refreshing crunch in every bite.",
      origin: "Shimla, Himachal Pradesh",
      shelfLife: "10–14 days",
      storage: "Keep refrigerated for extra crunch",
      nutrition: "Rich in Dietary Fiber & Vitamin C",
      variants: [
        { label: "500 g (3–4 pcs)", price: 95, mrp: 120 },
        { label: "1 kg (6–7 pcs)", price: 180, mrp: 230 },
        { label: "2 kg family pack", price: 345, mrp: 450 }
      ],
      reviews: [
        { author: "Sayan Dutta", rating: 5, date: "2 days ago", text: "Very crunchy and sweet. Kids finished them in two days!" }
      ]
    },
    {
      id: "bananas",
      name: "Ripe Robusta Bananas",
      category: "Fruits",
      image: "images/bananas.jpg",
      rating: 4.7,
      reviewsCount: 164,
      description: "Naturally ripened, creamy sweet bananas packed with instant energy. Perfect for breakfast oats, post-workout smoothies, or quick snacks.",
      origin: "Nadia, West Bengal",
      shelfLife: "3–4 days",
      storage: "Keep at room temperature away from direct sun",
      nutrition: "High in Potassium & Natural Energy",
      variants: [
        { label: "6 pcs", price: 30, mrp: 38 },
        { label: "12 pcs (1 dozen)", price: 55, mrp: 70 }
      ],
      reviews: [
        { author: "Priya Paul", rating: 5, date: "3 days ago", text: "Arrived at the perfect ripeness — yellow with zero black spots." }
      ]
    },
    {
      id: "oranges",
      name: "Fresh Valencia Oranges",
      category: "Fruits",
      image: "images/oranges.jpg",
      rating: 4.6,
      reviewsCount: 89,
      description: "Sun-kissed, thin-skinned oranges brimming with sweet citrus juice. Excellent for fresh morning juice or peeling as an afternoon refreshment.",
      origin: "Nagpur Orchards",
      shelfLife: "7–10 days",
      storage: "Cool place or fridge crisper",
      nutrition: "Excellent source of Vitamin C & Hydration",
      variants: [
        { label: "500 g", price: 65, mrp: 80 },
        { label: "1 kg", price: 120, mrp: 155 }
      ],
      reviews: [
        { author: "Ritwik Bose", rating: 4, date: "6 days ago", text: "Very juicy and refreshing, great for morning juice." }
      ]
    },
    {
      id: "mangoes",
      name: "Alphonso Mangoes (Premium)",
      category: "Fruits",
      image: "images/mangoes.jpg",
      rating: 4.9,
      reviewsCount: 230,
      description: "Aromatic, golden-saffron Alphonso mangoes known for their silky, fiberless pulp and rich tropical sweetness. Naturally ripened without carbide.",
      origin: "Ratnagiri, Maharashtra",
      shelfLife: "4–6 days",
      storage: "Room temperature until soft, then chill",
      nutrition: "Rich in Vitamin A, Vitamin C & Antioxidants",
      variants: [
        { label: "500 g (2 pcs)", price: 170, mrp: 210 },
        { label: "1 kg (4 pcs)", price: 320, mrp: 410 }
      ],
      reviews: [
        { author: "Debolina Mitra", rating: 5, date: "1 day ago", text: "Incredible aroma and sweetness! Worth every rupee." }
      ]
    },
    {
      id: "milk",
      name: "Full Cream Farm Milk",
      category: "Dairy & Bakery",
      image: "images/milk.jpg",
      rating: 4.8,
      reviewsCount: 312,
      description: "Rich, creamy pasteurized farm milk bottled hygienically in glass to lock in freshness. Ideal for tea, coffee, paneer making, and desserts.",
      origin: "Fresh Food Dairy Co-op",
      shelfLife: "2 days (chilled)",
      storage: "Refrigerate immediately at 4°C",
      nutrition: "Rich in Calcium, Protein & Vitamin D",
      variants: [
        { label: "500 ml bottle", price: 36, mrp: 40 },
        { label: "1 L bottle", price: 66, mrp: 75 }
      ],
      reviews: [
        { author: "Koushik Mondal", rating: 5, date: "1 day ago", text: "Thick cream layer and tastes super pure. Delivery was right on time." }
      ]
    },
    {
      id: "eggs",
      name: "Farm Fresh Brown Eggs",
      category: "Dairy & Bakery",
      image: "images/eggs.jpg",
      rating: 4.8,
      reviewsCount: 194,
      description: "Free-range brown eggs with rich golden yolks, carefully packed in sturdy eco-friendly pulp trays for safe doorstep delivery.",
      origin: "Kalyani Free-Range Farm",
      shelfLife: "14 days",
      storage: "Store in refrigerator",
      nutrition: "6g Complete Protein per egg",
      variants: [
        { label: "6 pcs tray", price: 60, mrp: 72 },
        { label: "12 pcs tray", price: 110, mrp: 138 }
      ],
      reviews: [
        { author: "Tanmay Pal", rating: 5, date: "4 days ago", text: "All 12 eggs arrived intact. Bright yolks and super fresh." }
      ]
    },
    {
      id: "bread",
      name: "Artisan Whole Wheat Bread",
      category: "Dairy & Bakery",
      image: "images/bread.jpg",
      rating: 4.7,
      reviewsCount: 118,
      description: "Slow-fermented whole wheat loaf baked fresh every dawn with a lightly crisp crust and soft, nutty crumb. Zero preservatives or added colors.",
      origin: "Fresh Food Bakery, Kolkata",
      shelfLife: "3–4 days",
      storage: "Keep tightly sealed in a cool place",
      nutrition: "100% Whole Grain Fiber & Plant Protein",
      variants: [
        { label: "400 g sliced loaf", price: 55, mrp: 68 },
        { label: "800 g family loaf", price: 102, mrp: 130 }
      ],
      reviews: [
        { author: "Neha Chatterjee", rating: 5, date: "2 days ago", text: "Toasts beautifully and stays soft till the last slice." }
      ]
    },
    {
      id: "olive-oil",
      name: "Extra Virgin Olive Oil",
      category: "Pantry Staples",
      image: "images/olive-oil.jpg",
      rating: 4.9,
      reviewsCount: 129,
      description: "First cold-pressed golden extra virgin olive oil with a delicate peppery finish. Ideal for salads, roasting veggies, and everyday heart-healthy cooking.",
      origin: "Cold-Pressed Mediterranean Blend",
      shelfLife: "18 months",
      storage: "Store away from heat and direct light",
      nutrition: "Rich in Monounsaturated Fats & Vitamin E",
      variants: [
        { label: "250 ml glass bottle", price: 270, mrp: 325 },
        { label: "500 ml glass bottle", price: 495, mrp: 610 }
      ],
      reviews: [
        { author: "Sohini Sarkar", rating: 5, date: "5 days ago", text: "Smooth, aromatic, and great value for cold-pressed oil." }
      ]
    }
  ];

  const CATEGORIES = ["All", "Vegetables", "Fruits", "Dairy & Bakery", "Pantry Staples"];
  const COUPONS = {
    FRESH10: { type: "percent", value: 10, label: "10% off your order" },
    WELCOME50: { type: "flat", value: 50, minOrder: 250, label: "₹50 off orders above ₹250" }
  };
  const ORDER_STEPS = ["Order Placed", "Packed at Store", "Out for Delivery", "Delivered"];

  const STORAGE_KEY = "fresh_food_state_v1";

  let state = {
    route: "home",
    selectedProductId: null,
    category: "All",
    search: "",
    sort: "featured",
    cart: [], // { productId, variantIndex, qty }
    wishlist: [], // [productId]
    appliedCoupon: null,
    orders: [], // placed orders
    customReviews: {}, // { productId: [review] }
    pdpVariantIndex: 0,
    pdpQty: 1,
    paymentMethod: "upi",
    upiApp: "GPay",
    selectedBank: "State Bank of India",
    deliverySlot: "Express (15–20 min)",
    address: {
      name: "",
      phone: "",
      street: "",
      city: "Kolkata",
      pincode: ""
    }
  };

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        state.cart = Array.isArray(parsed.cart) ? parsed.cart : [];
        state.wishlist = Array.isArray(parsed.wishlist) ? parsed.wishlist : [];
        state.orders = Array.isArray(parsed.orders) ? parsed.orders : [];
        state.appliedCoupon = parsed.appliedCoupon || null;
        state.customReviews = parsed.customReviews || {};
        if (parsed.address) state.address = { ...state.address, ...parsed.address };
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        cart: state.cart,
        wishlist: state.wishlist,
        orders: state.orders,
        appliedCoupon: state.appliedCoupon,
        customReviews: state.customReviews,
        address: state.address
      }));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function formatINR(num) {
    return "₹" + Math.round(num).toLocaleString("en-IN");
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getCartItem(productId, variantIndex = 0) {
    return state.cart.find((item) => item.productId === productId && item.variantIndex === variantIndex);
  }

  function getProductTotalQty(productId) {
    return state.cart.filter((i) => i.productId === productId).reduce((s, i) => s + i.qty, 0);
  }

  function getCartTotals() {
    let subtotal = 0;
    let mrpTotal = 0;
    let totalItems = 0;
    state.cart.forEach((item) => {
      const p = getProduct(item.productId);
      if (!p) return;
      const v = p.variants[item.variantIndex] || p.variants[0];
      subtotal += v.price * item.qty;
      mrpTotal += v.mrp * item.qty;
      totalItems += item.qty;
    });

    let discount = 0;
    if (state.appliedCoupon && COUPONS[state.appliedCoupon]) {
      const c = COUPONS[state.appliedCoupon];
      if (c.type === "percent") {
        discount = Math.round((subtotal * c.value) / 100);
      } else if (c.type === "flat" && subtotal >= (c.minOrder || 0)) {
        discount = c.value;
      }
    }

    const deliveryFee = subtotal === 0 ? 0 : subtotal >= 499 ? 0 : 29;
    const grandTotal = Math.max(0, subtotal - discount + deliveryFee);
    const savings = Math.max(0, mrpTotal - subtotal + discount);

    return { subtotal, mrpTotal, discount, deliveryFee, grandTotal, totalItems, savings };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  function updateHeader() {
    const { grandTotal, totalItems } = getCartTotals();
    document.getElementById("cartCountText").textContent = `${totalItems} item${totalItems === 1 ? "" : "s"}`;
    document.getElementById("cartTotalText").textContent = formatINR(grandTotal);

    const wBadge = document.getElementById("wishlistBadge");
    wBadge.textContent = state.wishlist.length;
    wBadge.classList.toggle("hidden", state.wishlist.length === 0);

    const oBadge = document.getElementById("ordersBadge");
    oBadge.textContent = state.orders.length;
    oBadge.classList.toggle("hidden", state.orders.length === 0);

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active-nav", btn.dataset.route === state.route);
    });
  }

  function navigate(route, productId = null) {
    state.route = route;
    if (route === "product" && productId) {
      state.selectedProductId = productId;
      state.pdpVariantIndex = 0;
      state.pdpQty = 1;
      window.location.hash = `product/${productId}`;
    } else {
      window.location.hash = route;
    }
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncRouteFromHash() {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("product/")) {
      const id = hash.slice("product/".length);
      if (getProduct(id)) {
        state.route = "product";
        state.selectedProductId = id;
        return;
      }
    }
    if (["home", "wishlist", "cart", "payment", "orders"].includes(hash)) {
      state.route = hash;
    } else {
      state.route = "home";
    }
  }

  function addToCart(productId, variantIndex = 0, qty = 1, silent = false) {
    const existing = getCartItem(productId, variantIndex);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId, variantIndex, qty });
    }
    saveState();
    updateHeader();
    if (!silent) {
      const p = getProduct(productId);
      showToast(`Added ${p ? p.name : "item"} to cart`);
    }
  }

  function changeCartQty(productId, variantIndex, delta) {
    const idx = state.cart.findIndex((i) => i.productId === productId && i.variantIndex === variantIndex);
    if (idx === -1) {
      if (delta > 0) addToCart(productId, variantIndex, delta);
      return;
    }
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveState();
    updateHeader();
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast("Saved to your wishlist");
    } else {
      state.wishlist.splice(idx, 1);
      showToast("Removed from wishlist");
    }
    saveState();
    updateHeader();
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesCat = state.category === "All" || p.category === state.category;
      const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    const getDefaultVariant = (p) => p.variants[0];
    const getDiscountPct = (p) => {
      const v = getDefaultVariant(p);
      return Math.round(((v.mrp - v.price) / v.mrp) * 100);
    };

    if (state.sort === "price-asc") list = [...list].sort((a, b) => getDefaultVariant(a).price - getDefaultVariant(b).price);
    if (state.sort === "price-desc") list = [...list].sort((a, b) => getDefaultVariant(b).price - getDefaultVariant(a).price);
    if (state.sort === "rating-desc") list = [...list].sort((a, b) => b.rating - a.rating);
    if (state.sort === "discount-desc") list = [...list].sort((a, b) => getDiscountPct(b) - getDiscountPct(a));
    return list;
  }

  function buildProductCardHtml(p) {
    const v = p.variants[0];
    const discountPct = Math.round(((v.mrp - v.price) / v.mrp) * 100);
    const qtyInCart = getProductTotalQty(p.id);
    const wished = state.wishlist.includes(p.id);
    const defaultCartItem = getCartItem(p.id, 0);
    const stepperQty = defaultCartItem ? defaultCartItem.qty : 0;

    return `
      <article class="product-card" data-product-id="${escapeHtml(p.id)}">
        <div class="card-media" data-open-product="${escapeHtml(p.id)}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          ${discountPct > 0 ? `<span class="discount-badge">${discountPct}% OFF</span>` : ""}
          <button type="button" class="wish-btn ${wished ? "active" : ""}" data-wish="${escapeHtml(p.id)}" aria-label="${wished ? "Remove from saved" : "Save item"}">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
          </button>
        </div>
        <div class="card-body">
          <span class="card-cat">${escapeHtml(p.category)}</span>
          <h3 class="card-title" data-open-product="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
          <div class="card-meta">
            <span>${escapeHtml(v.label)}</span>
            <span class="rating-pill">★ ${p.rating.toFixed(1)}</span>
          </div>
          <div class="card-footer">
            <div class="price-block">
              <span class="price-now">${formatINR(v.price)}</span>
              <span class="price-mrp">${formatINR(v.mrp)}</span>
            </div>
            ${stepperQty > 0 ? `
              <div class="qty-stepper" aria-label="Quantity in cart">
                <button type="button" data-dec="${escapeHtml(p.id)}" aria-label="Decrease quantity">−</button>
                <span>${stepperQty}</span>
                <button type="button" data-inc="${escapeHtml(p.id)}" aria-label="Increase quantity">+</button>
              </div>
            ` : `
              <button type="button" class="add-btn" data-add="${escapeHtml(p.id)}">${qtyInCart > 0 ? `Add (${qtyInCart})` : "+ Add"}</button>
            `}
          </div>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const chipsEl = document.getElementById("categoryChips");
    chipsEl.innerHTML = CATEGORIES.map((cat) => `
      <button type="button" class="chip ${state.category === cat ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
    `).join("");

    const list = getFilteredProducts();
    document.getElementById("resultsCount").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;

    const gridEl = document.getElementById("productGrid");
    if (list.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🥬</div>
          <h3>No groceries matched "${escapeHtml(state.search)}"</h3>
          <p>Try searching for tomatoes, apples, milk, bread, or reset filters.</p>
          <button type="button" class="btn btn-primary" id="resetFilterBtn">Show All Products</button>
        </div>
      `;
      document.getElementById("resetFilterBtn").addEventListener("click", () => {
        state.search = "";
        state.category = "All";
        document.getElementById("searchInput").value = "";
        document.getElementById("clearSearchBtn").classList.add("hidden");
        renderHome();
      });
    } else {
      gridEl.innerHTML = list.map(buildProductCardHtml).join("");
    }
  }

  function renderProductDetail() {
    const p = getProduct(state.selectedProductId) || PRODUCTS[0];
    if (!p) return;
    const v = p.variants[state.pdpVariantIndex] || p.variants[0];
    const discountPct = Math.round(((v.mrp - v.price) / v.mrp) * 100);
    const wished = state.wishlist.includes(p.id);
    const allReviews = [...(state.customReviews[p.id] || []), ...p.reviews];
    const related = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4);

    const container = document.getElementById("productDetailContainer");
    container.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <button type="button" data-route="home">Home</button>
        <span>/</span>
        <button type="button" id="crumbCatBtn">${escapeHtml(p.category)}</button>
        <span>/</span>
        <span>${escapeHtml(p.name)}</span>
      </nav>

      <div class="pdp-grid">
        <div class="pdp-image-box">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
          ${discountPct > 0 ? `<span class="discount-badge">${discountPct}% OFF</span>` : ""}
          <button type="button" class="wish-btn ${wished ? "active" : ""}" id="pdpWishBtn" aria-label="Toggle wishlist">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
          </button>
        </div>

        <div class="pdp-info">
          <span class="card-cat">${escapeHtml(p.category)}</span>
          <h1>${escapeHtml(p.name)}</h1>
          <div class="pdp-rating-row">
            <span class="rating-pill">★ ${p.rating.toFixed(1)}</span>
            <span>${p.reviewsCount + (state.customReviews[p.id]?.length || 0)} verified ratings</span>
            <span class="stock-badge">In Stock • Ready in 15 mins</span>
          </div>

          <div class="pdp-price-box">
            <span class="pdp-price-now">${formatINR(v.price)}</span>
            <span class="pdp-price-mrp">${formatINR(v.mrp)}</span>
            ${discountPct > 0 ? `<span class="pdp-save-tag">Save ${formatINR(v.mrp - v.price)}</span>` : ""}
          </div>

          <p class="pdp-desc">${escapeHtml(p.description)}</p>

          <span class="pdp-section-label">Choose Pack Size</span>
          <div class="variant-row">
            ${p.variants.map((vr, idx) => `
              <button type="button" class="variant-btn ${idx === state.pdpVariantIndex ? "active" : ""}" data-variant="${idx}">
                <strong>${escapeHtml(vr.label)}</strong>
                <span>${formatINR(vr.price)}</span>
              </button>
            `).join("")}
          </div>

          <div class="pdp-actions">
            <div class="pdp-qty-control">
              <button type="button" id="pdpQtyDec" aria-label="Decrease quantity">−</button>
              <span id="pdpQtyVal">${state.pdpQty}</span>
              <button type="button" id="pdpQtyInc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="pdpAddCartBtn">Add to Cart • ${formatINR(v.price * state.pdpQty)}</button>
            <button type="button" class="btn btn-outline" id="pdpBuyNowBtn">Buy Now</button>
          </div>

          <div class="highlights-list">
            <div class="highlight-card"><span>Source / Origin</span><strong>${escapeHtml(p.origin)}</strong></div>
            <div class="highlight-card"><span>Freshness / Shelf Life</span><strong>${escapeHtml(p.shelfLife)}</strong></div>
            <div class="highlight-card"><span>Storage Tip</span><strong>${escapeHtml(p.storage)}</strong></div>
            <div class="highlight-card"><span>Nutrition</span><strong>${escapeHtml(p.nutrition)}</strong></div>
          </div>
        </div>
      </div>

      <div class="pdp-extra-grid">
        <div class="panel-card">
          <h3>Customer Reviews (${allReviews.length})</h3>
          ${allReviews.map((r) => `
            <div class="review-item">
              <div class="review-head">
                <strong>${escapeHtml(r.author)}</strong>
                <span class="rating-pill">★ ${r.rating}</span>
              </div>
              <div class="muted" style="font-size:0.75rem;margin-bottom:4px;">${escapeHtml(r.date)}</div>
              <p>${escapeHtml(r.text)}</p>
            </div>
          `).join("")}
        </div>

        <div class="panel-card">
          <h3>Write a Review</h3>
          <p class="muted small-text" style="margin-top:0;">Tried ${escapeHtml(p.name)}? Share your freshness feedback with other shoppers.</p>
          <form class="review-form" id="reviewForm">
            <input type="text" class="form-input" id="revAuthor" placeholder="Your name" required />
            <select class="form-select" id="revRating">
              <option value="5">★★★★★ — Super Fresh (5/5)</option>
              <option value="4">★★★★☆ — Good Quality (4/5)</option>
              <option value="3">★★★☆☆ — Average (3/5)</option>
            </select>
            <textarea class="form-textarea" id="revText" rows="3" placeholder="How was the quality and delivery?" required></textarea>
            <button type="submit" class="btn btn-primary">Post Review</button>
          </form>
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <h3 style="margin:0;font-size:1.25rem;">More in ${escapeHtml(p.category)}</h3>
      </div>
      <div class="product-grid">
        ${related.map(buildProductCardHtml).join("")}
      </div>
    `;

    document.getElementById("crumbCatBtn").addEventListener("click", () => {
      state.category = p.category;
      navigate("home");
    });

    document.getElementById("pdpWishBtn").addEventListener("click", () => {
      toggleWishlist(p.id);
      renderProductDetail();
    });

    container.querySelectorAll("[data-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pdpVariantIndex = Number(btn.dataset.variant);
        renderProductDetail();
      });
    });

    document.getElementById("pdpQtyDec").addEventListener("click", () => {
      state.pdpQty = Math.max(1, state.pdpQty - 1);
      renderProductDetail();
    });

    document.getElementById("pdpQtyInc").addEventListener("click", () => {
      state.pdpQty = Math.min(20, state.pdpQty + 1);
      renderProductDetail();
    });

    document.getElementById("pdpAddCartBtn").addEventListener("click", () => {
      addToCart(p.id, state.pdpVariantIndex, state.pdpQty);
    });

    document.getElementById("pdpBuyNowBtn").addEventListener("click", () => {
      addToCart(p.id, state.pdpVariantIndex, state.pdpQty, true);
      navigate("payment");
    });

    document.getElementById("reviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const author = document.getElementById("revAuthor").value.trim();
      const rating = Number(document.getElementById("revRating").value);
      const text = document.getElementById("revText").value.trim();
      if (!author || !text) return;
      if (!state.customReviews[p.id]) state.customReviews[p.id] = [];
      state.customReviews[p.id].unshift({ author, rating, date: "Just now", text });
      saveState();
      showToast("Thanks! Your review has been posted.");
      renderProductDetail();
    });
  }

  function renderWishlist() {
    const grid = document.getElementById("wishlistGrid");
    const items = state.wishlist.map(getProduct).filter(Boolean);
    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">💚</div>
          <h3>Your saved list is empty</h3>
          <p>Tap the heart icon on any grocery item to save it for later.</p>
          <button type="button" class="btn btn-primary" data-route="home">Explore Fresh Food</button>
        </div>
      `;
    } else {
      grid.innerHTML = items.map(buildProductCardHtml).join("");
    }
  }

  function renderCart() {
    const container = document.getElementById("cartContainer");
    const totals = getCartTotals();
    document.getElementById("cartSubtitle").textContent = totals.totalItems > 0
      ? `${totals.totalItems} item${totals.totalItems === 1 ? "" : "s"} ready for fast doorstep delivery.`
      : "Your cart is currently empty.";

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add farm-fresh vegetables, juicy fruits, or dairy essentials to start your order.</p>
          <button type="button" class="btn btn-primary" data-route="home">Start Shopping</button>
        </div>
      `;
      return;
    }

    const freeRemaining = Math.max(0, 499 - totals.subtotal);
    container.innerHTML = `
      <div class="split-layout">
        <div class="panel-card">
          ${state.cart.map((item) => {
            const p = getProduct(item.productId);
            if (!p) return "";
            const v = p.variants[item.variantIndex] || p.variants[0];
            return `
              <div class="cart-item">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="cart-thumb" data-open-product="${escapeHtml(p.id)}" />
                <div>
                  <h4 class="cart-item-title" data-open-product="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h4>
                  <div class="cart-item-sub">${escapeHtml(v.label)} • ${formatINR(v.price)} each</div>
                  <div class="qty-stepper">
                    <button type="button" data-cart-dec="${escapeHtml(p.id)}" data-vidx="${item.variantIndex}" aria-label="Decrease">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-inc="${escapeHtml(p.id)}" data-vidx="${item.variantIndex}" aria-label="Increase">+</button>
                  </div>
                </div>
                <div class="cart-item-right">
                  <strong>${formatINR(v.price * item.qty)}</strong>
                  <button type="button" class="remove-link" data-cart-remove="${escapeHtml(p.id)}" data-vidx="${item.variantIndex}">Remove</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <aside class="panel-card">
          <h3>Bill Summary</h3>
          <div class="free-deliv-note">
            ${freeRemaining > 0
              ? `Add ${formatINR(freeRemaining)} more for FREE express delivery!`
              : "Yay! You unlocked FREE express delivery."}
          </div>

          <form class="coupon-row" id="couponForm">
            <input type="text" class="form-input" id="couponInput" placeholder="Promo code (FRESH10)" value="${escapeHtml(state.appliedCoupon || "")}" />
            <button type="submit" class="btn btn-outline" style="white-space:nowrap;">Apply</button>
          </form>
          ${state.appliedCoupon ? `
            <div style="font-size:0.8rem;color:var(--green-700);font-weight:600;margin-bottom:10px;display:flex;justify-content:space-between;">
              <span>Applied: ${escapeHtml(state.appliedCoupon)}</span>
              <button type="button" id="removeCouponBtn" style="color:var(--red-600);font-weight:700;">Remove</button>
            </div>
          ` : ""}

          <div class="summary-row"><span>Items Subtotal</span><span>${formatINR(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="summary-row discount"><span>Coupon Discount</span><span>−${formatINR(totals.discount)}</span></div>` : ""}
          <div class="summary-row"><span>Delivery Fee</span><span>${totals.deliveryFee === 0 ? "FREE" : formatINR(totals.deliveryFee)}</span></div>
          <div class="summary-total"><span>Total Payable</span><span>${formatINR(totals.grandTotal)}</span></div>
          ${totals.savings > 0 ? `<div class="muted small-text" style="margin-bottom:14px;">You save ${formatINR(totals.savings)} on this order.</div>` : ""}

          <button type="button" class="btn btn-primary btn-full" id="proceedToPayBtn">Proceed to Payment &rarr;</button>
        </aside>
      </div>
    `;

    document.getElementById("couponForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const code = document.getElementById("couponInput").value.trim().toUpperCase();
      if (!code) return;
      if (!COUPONS[code]) {
        showToast("Invalid code. Try FRESH10 or WELCOME50.");
        return;
      }
      if (COUPONS[code].minOrder && totals.subtotal < COUPONS[code].minOrder) {
        showToast(`Add ${formatINR(COUPONS[code].minOrder - totals.subtotal)} more to use ${code}.`);
        return;
      }
      state.appliedCoupon = code;
      saveState();
      showToast(`Coupon ${code} applied!`);
      renderCart();
    });

    const remCoupon = document.getElementById("removeCouponBtn");
    if (remCoupon) {
      remCoupon.addEventListener("click", () => {
        state.appliedCoupon = null;
        saveState();
        renderCart();
      });
    }

    document.getElementById("proceedToPayBtn").addEventListener("click", () => {
      navigate("payment");
    });
  }

  function renderPayment() {
    const container = document.getElementById("paymentContainer");
    const totals = getCartTotals();

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">💳</div>
          <h3>No items to pay for yet</h3>
          <p>Add groceries to your cart before opening the checkout gateway.</p>
          <button type="button" class="btn btn-primary" data-route="home">Shop Groceries</button>
        </div>
      `;
      return;
    }

    const slots = [
      { id: "Express (15–20 min)", sub: "Fastest drop" },
      { id: "Morning (7–10 AM)", sub: "Tomorrow" },
      { id: "Evening (5–8 PM)", sub: "Today / Next" }
    ];

    let methodHtml = "";
    if (state.paymentMethod === "upi") {
      methodHtml = `
        <div class="pay-panel">
          <div class="upi-apps">
            ${["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => `
              <button type="button" class="upi-chip ${state.upiApp === app ? "active" : ""}" data-upi="${app}">${app}</button>
            `).join("")}
          </div>
          <div class="form-field">
            <label for="upiIdInput">UPI ID (Demo)</label>
            <input type="text" id="upiIdInput" class="form-input" placeholder="freshfood@okaxis" value="demo.shopper@okaxis" />
          </div>
          <p class="muted small-text" style="margin:8px 0 0;">Demo mode: Any UPI ID format works immediately without opening a real banking app.</p>
        </div>
      `;
    } else if (state.paymentMethod === "card") {
      methodHtml = `
        <div class="pay-panel">
          <div class="card-preview">
            <div class="card-preview-top">
              <span>FRESH FOOD PAY</span>
              <span>DEMO CARD</span>
            </div>
            <div class="card-preview-num" id="previewCardNum">4532 •••• •••• 8891</div>
            <div class="card-preview-bottom">
              <span id="previewCardName">CARD HOLDER</span>
              <span id="previewCardExp">12/29</span>
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field full">
              <label for="cardNum">Card Number (Fake / Demo)</label>
              <input type="text" id="cardNum" class="form-input" maxlength="19" placeholder="4532 1234 5678 8891" value="4532 1234 5678 8891" />
            </div>
            <div class="form-field full">
              <label for="cardHolder">Name on Card</label>
              <input type="text" id="cardHolder" class="form-input" placeholder="Full Name" value="${escapeHtml(state.address.name || "")}" />
            </div>
            <div class="form-field">
              <label for="cardExp">Expiry (MM/YY)</label>
              <input type="text" id="cardExp" class="form-input" maxlength="5" placeholder="12/29" value="12/29" />
            </div>
            <div class="form-field">
              <label for="cardCvv">CVV</label>
              <input type="password" id="cardCvv" class="form-input" maxlength="4" placeholder="123" value="123" />
            </div>
          </div>
        </div>
      `;
    } else if (state.paymentMethod === "netbanking") {
      methodHtml = `
        <div class="pay-panel">
          <span class="pdp-section-label">Choose Demo Bank</span>
          <div class="bank-grid">
            ${["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank"].map((b) => `
              <button type="button" class="bank-btn ${state.selectedBank === b ? "active" : ""}" data-bank="${escapeHtml(b)}">${escapeHtml(b)}</button>
            `).join("")}
          </div>
          <p class="muted small-text" style="margin:10px 0 0;">Simulated net banking approval — no redirect or real credentials needed.</p>
        </div>
      `;
    } else {
      methodHtml = `
        <div class="pay-panel">
          <strong style="display:block;margin-bottom:4px;">Pay Cash or UPI on Delivery</strong>
          <p class="muted small-text" style="margin:0;">Inspect your fresh groceries at your doorstep before paying the delivery partner.</p>
        </div>
      `;
    }

    container.innerHTML = `
      <form id="checkoutForm" class="split-layout">
        <div style="display:grid;gap:20px;">
          <div class="panel-card">
            <h3>1. Delivery Address</h3>
            <div class="form-grid">
              <div class="form-field">
                <label for="addrName">Full Name *</label>
                <input type="text" id="addrName" class="form-input" required placeholder="e.g. Aditya Ghorai" value="${escapeHtml(state.address.name)}" />
              </div>
              <div class="form-field">
                <label for="addrPhone">Mobile Number *</label>
                <input type="tel" id="addrPhone" class="form-input" required pattern="[0-9]{10}" maxlength="10" placeholder="10-digit number" value="${escapeHtml(state.address.phone)}" />
              </div>
              <div class="form-field full">
                <label for="addrStreet">House / Flat No., Street &amp; Landmark *</label>
                <input type="text" id="addrStreet" class="form-input" required placeholder="e.g. 24B Park Street, Near Metro Gate" value="${escapeHtml(state.address.street)}" />
              </div>
              <div class="form-field">
                <label for="addrCity">City *</label>
                <input type="text" id="addrCity" class="form-input" required value="${escapeHtml(state.address.city)}" />
              </div>
              <div class="form-field">
                <label for="addrPin">Pincode *</label>
                <input type="text" id="addrPin" class="form-input" required pattern="[0-9]{6}" maxlength="6" placeholder="700016" value="${escapeHtml(state.address.pincode)}" />
              </div>
            </div>

            <div style="margin-top:16px;">
              <span class="pdp-section-label">Delivery Slot</span>
              <div class="slot-row">
                ${slots.map((s) => `
                  <button type="button" class="slot-btn ${state.deliverySlot === s.id ? "active" : ""}" data-slot="${escapeHtml(s.id)}">
                    <strong>${escapeHtml(s.id)}</strong>
                    <span>${escapeHtml(s.sub)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="panel-card">
            <h3>2. Payment Method (Simulated Gateway)</h3>
            <div class="pay-tabs">
              <button type="button" class="pay-tab ${state.paymentMethod === "upi" ? "active" : ""}" data-pay="upi">UPI</button>
              <button type="button" class="pay-tab ${state.paymentMethod === "card" ? "active" : ""}" data-pay="card">Card</button>
              <button type="button" class="pay-tab ${state.paymentMethod === "netbanking" ? "active" : ""}" data-pay="netbanking">Net Banking</button>
              <button type="button" class="pay-tab ${state.paymentMethod === "cod" ? "active" : ""}" data-pay="cod">COD</button>
            </div>
            ${methodHtml}
          </div>
        </div>

        <aside class="panel-card">
          <h3>Order Summary</h3>
          <div style="max-height:220px;overflow-y:auto;margin-bottom:12px;">
            ${state.cart.map((item) => {
              const p = getProduct(item.productId);
              if (!p) return "";
              const v = p.variants[item.variantIndex] || p.variants[0];
              return `
                <div class="order-item-row" style="padding:6px 0;border-bottom:1px solid var(--border-soft);">
                  <span>${escapeHtml(p.name)} <small class="muted">(${escapeHtml(v.label)} × ${item.qty})</small></span>
                  <strong>${formatINR(v.price * item.qty)}</strong>
                </div>
              `;
            }).join("")}
          </div>
          <div class="summary-row"><span>Subtotal</span><span>${formatINR(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="summary-row discount"><span>Coupon (${escapeHtml(state.appliedCoupon)})</span><span>−${formatINR(totals.discount)}</span></div>` : ""}
          <div class="summary-row"><span>Delivery Fee</span><span>${totals.deliveryFee === 0 ? "FREE" : formatINR(totals.deliveryFee)}</span></div>
          <div class="summary-total"><span>Payable Now</span><span>${formatINR(totals.grandTotal)}</span></div>
          <button type="submit" class="btn btn-primary btn-full" id="payNowBtn">
            ${state.paymentMethod === "cod" ? `Place COD Order • ${formatINR(totals.grandTotal)}` : `Pay ${formatINR(totals.grandTotal)} Securely`}
          </button>
          <p class="muted" style="font-size:0.75rem;text-align:center;margin:10px 0 0;">
            🔒 Demo Fresh Food Pay Gateway — No real card or UPI charge occurs.
          </p>
        </aside>
      </form>
    `;

    container.querySelectorAll("[data-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.deliverySlot = btn.dataset.slot;
        renderPayment();
      });
    });

    container.querySelectorAll("[data-pay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.paymentMethod = btn.dataset.pay;
        renderPayment();
      });
    });

    container.querySelectorAll("[data-upi]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.upiApp = btn.dataset.upi;
        renderPayment();
      });
    });

    container.querySelectorAll("[data-bank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedBank = btn.dataset.bank;
        renderPayment();
      });
    });

    // Live Card Preview
    const cardNumEl = document.getElementById("cardNum");
    const cardHolderEl = document.getElementById("cardHolder");
    const cardExpEl = document.getElementById("cardExp");
    if (cardNumEl) {
      cardNumEl.addEventListener("input", () => {
        const digits = cardNumEl.value.replace(/\D/g, "").slice(0, 16);
        cardNumEl.value = digits.replace(/(.{4})/g, "$1 ").trim();
        document.getElementById("previewCardNum").textContent = cardNumEl.value || "•••• •••• •••• ••••";
      });
      cardHolderEl.addEventListener("input", () => {
        document.getElementById("previewCardName").textContent = (cardHolderEl.value || "CARD HOLDER").toUpperCase();
      });
      cardExpEl.addEventListener("input", () => {
        let d = cardExpEl.value.replace(/\D/g, "").slice(0, 4);
        if (d.length >= 3) d = d.slice(0, 2) + "/" + d.slice(2);
        cardExpEl.value = d;
        document.getElementById("previewCardExp").textContent = d || "MM/YY";
      });
    }

    document.getElementById("checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.address = {
        name: document.getElementById("addrName").value.trim(),
        phone: document.getElementById("addrPhone").value.trim(),
        street: document.getElementById("addrStreet").value.trim(),
        city: document.getElementById("addrCity").value.trim(),
        pincode: document.getElementById("addrPin").value.trim()
      };
      saveState();
      simulatePaymentAndPlaceOrder();
    });
  }

  function simulatePaymentAndPlaceOrder() {
    const modal = document.getElementById("paymentModal");
    const spinner = document.getElementById("paymentSpinner");
    const check = document.getElementById("paymentSuccessIcon");
    const title = document.getElementById("paymentModalTitle");
    const text = document.getElementById("paymentModalText");

    spinner.classList.remove("hidden");
    check.classList.add("hidden");
    title.textContent = state.paymentMethod === "cod" ? "Confirming your order..." : "Connecting to Fresh Food Pay...";
    text.textContent = state.paymentMethod === "cod" ? "Reserving your fresh items at the nearest store." : "Simulating encrypted gateway verification...";
    modal.classList.remove("hidden");

    setTimeout(() => {
      const totals = getCartTotals();
      const orderId = "FF-" + String(100000 + Math.floor(Math.random() * 900000));
      const methodLabel = state.paymentMethod === "upi"
        ? `UPI (${state.upiApp})`
        : state.paymentMethod === "card"
        ? "Credit/Debit Card"
        : state.paymentMethod === "netbanking"
        ? `Net Banking (${state.selectedBank})`
        : "Cash on Delivery";

      const orderItems = state.cart.map((item) => {
        const p = getProduct(item.productId);
        const v = p.variants[item.variantIndex] || p.variants[0];
        return {
          productId: p.id,
          name: p.name,
          image: p.image,
          variantIndex: item.variantIndex,
          variantLabel: v.label,
          price: v.price,
          qty: item.qty
        };
      });

      const order = {
        id: orderId,
        createdAt: new Date().toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }),
        items: orderItems,
        subtotal: totals.subtotal,
        discount: totals.discount,
        deliveryFee: totals.deliveryFee,
        total: totals.grandTotal,
        coupon: state.appliedCoupon,
        address: { ...state.address },
        slot: state.deliverySlot,
        paymentMethod: methodLabel,
        paymentStatus: state.paymentMethod === "cod" ? "Pay on Delivery" : "Paid (Demo)",
        step: 0,
        cancelled: false
      };

      state.orders.unshift(order);
      state.cart = [];
      state.appliedCoupon = null;
      saveState();
      updateHeader();

      spinner.classList.add("hidden");
      check.classList.remove("hidden");
      title.textContent = "Order Confirmed!";
      text.textContent = `Order ${orderId} placed successfully. Redirecting to order tracking...`;

      setTimeout(() => {
        modal.classList.add("hidden");
        navigate("orders");
      }, 1150);
    }, 1500);
  }

  function renderOrders() {
    const container = document.getElementById("ordersContainer");
    if (state.orders.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📦</div>
          <h3>No orders placed yet</h3>
          <p>When you place an order through Fresh Food, you can track every step right here.</p>
          <button type="button" class="btn btn-primary" data-route="home">Shop Groceries</button>
        </div>
      `;
      return;
    }

    container.innerHTML = state.orders.map((order) => {
      const badgeClass = order.cancelled
        ? "status-cancelled"
        : order.step >= 3
        ? "status-delivered"
        : "status-active";
      const badgeLabel = order.cancelled
        ? "Cancelled"
        : ORDER_STEPS[order.step] || "Order Placed";

      return `
        <article class="order-card">
          <div class="order-head">
            <div>
              <h3 class="order-id">${escapeHtml(order.id)}</h3>
              <div class="muted small-text">${escapeHtml(order.createdAt)} • ${escapeHtml(order.paymentMethod)} • <strong>${escapeHtml(order.paymentStatus)}</strong></div>
              <div class="muted small-text">Deliver to: ${escapeHtml(order.address.name)}, ${escapeHtml(order.address.street)}, ${escapeHtml(order.address.city)} - ${escapeHtml(order.address.pincode)} (${escapeHtml(order.slot)})</div>
            </div>
            <div style="text-align:right;">
              <span class="status-badge ${badgeClass}">${escapeHtml(badgeLabel)}</span>
              <div style="font-size:1.15rem;font-weight:800;margin-top:6px;">${formatINR(order.total)}</div>
            </div>
          </div>

          ${!order.cancelled ? `
            <div class="timeline" aria-label="Order tracking progress">
              ${ORDER_STEPS.map((st, idx) => `
                <div class="step-item ${idx <= order.step ? "done" : ""}">
                  <div class="step-dot">${idx <= order.step ? "✓" : idx + 1}</div>
                  <span>${escapeHtml(st)}</span>
                </div>
              `).join("")}
            </div>
          ` : ""}

          <div class="order-items-list">
            ${order.items.map((it) => `
              <div class="order-item-row">
                <span>${escapeHtml(it.name)} <small class="muted">(${escapeHtml(it.variantLabel)} × ${it.qty})</small></span>
                <strong>${formatINR(it.price * it.qty)}</strong>
              </div>
            `).join("")}
            ${order.discount > 0 ? `<div class="order-item-row" style="color:var(--green-700);"><span>Coupon Discount</span><span>−${formatINR(order.discount)}</span></div>` : ""}
            <div class="order-item-row muted"><span>Delivery Fee</span><span>${order.deliveryFee === 0 ? "FREE" : formatINR(order.deliveryFee)}</span></div>
          </div>

          <div class="order-actions">
            ${!order.cancelled && order.step < 3 ? `<button type="button" class="btn btn-primary" data-advance-order="${escapeHtml(order.id)}">Simulate Next Step &rarr;</button>` : ""}
            <button type="button" class="btn btn-outline" data-reorder="${escapeHtml(order.id)}">Reorder Items</button>
            ${!order.cancelled && order.step < 2 ? `<button type="button" class="btn btn-danger-outline" data-cancel-order="${escapeHtml(order.id)}">Cancel Order</button>` : ""}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderCurrentView() {
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.add("hidden");
      v.classList.remove("active");
    });

    const activeEl = document.getElementById(`view-${state.route}`);
    if (activeEl) {
      activeEl.classList.remove("hidden");
      activeEl.classList.add("active");
    }

    updateHeader();
    if (state.route === "home") renderHome();
    if (state.route === "product") renderProductDetail();
    if (state.route === "wishlist") renderWishlist();
    if (state.route === "cart") renderCart();
    if (state.route === "payment") renderPayment();
    if (state.route === "orders") renderOrders();
  }

  // Event Delegation
  document.addEventListener("click", (e) => {
    const routeBtn = e.target.closest("[data-route]");
    if (routeBtn) {
      e.preventDefault();
      navigate(routeBtn.dataset.route);
      return;
    }

    const openProd = e.target.closest("[data-open-product]");
    if (openProd) {
      navigate("product", openProd.dataset.openProduct);
      return;
    }

    const catBtn = e.target.closest("[data-cat]");
    if (catBtn) {
      state.category = catBtn.dataset.cat;
      renderHome();
      return;
    }

    const wishBtn = e.target.closest("[data-wish]");
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.wish);
      if (state.route === "home") renderHome();
      if (state.route === "wishlist") renderWishlist();
      if (state.route === "product") renderProductDetail();
      return;
    }

    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.add, 0, 1);
      if (state.route === "home") renderHome();
      if (state.route === "wishlist") renderWishlist();
      if (state.route === "product") renderProductDetail();
      return;
    }

    const incBtn = e.target.closest("[data-inc]");
    if (incBtn) {
      e.stopPropagation();
      changeCartQty(incBtn.dataset.inc, 0, 1);
      if (state.route === "home") renderHome();
      if (state.route === "wishlist") renderWishlist();
      if (state.route === "product") renderProductDetail();
      return;
    }

    const decBtn = e.target.closest("[data-dec]");
    if (decBtn) {
      e.stopPropagation();
      changeCartQty(decBtn.dataset.dec, 0, -1);
      if (state.route === "home") renderHome();
      if (state.route === "wishlist") renderWishlist();
      if (state.route === "product") renderProductDetail();
      return;
    }

    const cInc = e.target.closest("[data-cart-inc]");
    if (cInc) {
      changeCartQty(cInc.dataset.cartInc, Number(cInc.dataset.vidx), 1);
      renderCart();
      return;
    }

    const cDec = e.target.closest("[data-cart-dec]");
    if (cDec) {
      changeCartQty(cDec.dataset.cartDec, Number(cDec.dataset.vidx), -1);
      renderCart();
      return;
    }

    const cRem = e.target.closest("[data-cart-remove]");
    if (cRem) {
      const pid = cRem.dataset.cartRemove;
      const vidx = Number(cRem.dataset.vidx);
      state.cart = state.cart.filter((i) => !(i.productId === pid && i.variantIndex === vidx));
      saveState();
      updateHeader();
      renderCart();
      showToast("Item removed from cart");
      return;
    }

    const copyBtn = e.target.closest("[data-copy-code]");
    if (copyBtn) {
      const code = copyBtn.dataset.copyCode;
      state.appliedCoupon = code;
      saveState();
      try {
        navigator.clipboard.writeText(code).catch(() => {});
      } catch (_) {}
      showToast(`Code ${code} applied to your cart!`);
      if (state.route === "cart") renderCart();
      return;
    }

    const advBtn = e.target.closest("[data-advance-order]");
    if (advBtn) {
      const ord = state.orders.find((o) => o.id === advBtn.dataset.advanceOrder);
      if (ord && ord.step < 3) {
        ord.step += 1;
        saveState();
        renderOrders();
        showToast(`Order ${ord.id}: ${ORDER_STEPS[ord.step]}`);
      }
      return;
    }

    const reorderBtn = e.target.closest("[data-reorder]");
    if (reorderBtn) {
      const ord = state.orders.find((o) => o.id === reorderBtn.dataset.reorder);
      if (ord) {
        ord.items.forEach((it) => addToCart(it.productId, it.variantIndex || 0, it.qty, true));
        showToast(`Items from ${ord.id} added to cart!`);
        navigate("cart");
      }
      return;
    }

    const cancelBtn = e.target.closest("[data-cancel-order]");
    if (cancelBtn) {
      const ord = state.orders.find((o) => o.id === cancelBtn.dataset.cancelOrder);
      if (ord) {
        ord.cancelled = true;
        saveState();
        renderOrders();
        showToast(`Order ${ord.id} cancelled`);
      }
    }
  });

  // Static header & hero controls
  document.getElementById("brandLogo").addEventListener("click", (e) => {
    e.preventDefault();
    navigate("home");
  });

  document.getElementById("heroShopBtn").addEventListener("click", () => {
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("heroOffersBtn").addEventListener("click", () => {
    state.appliedCoupon = "FRESH10";
    saveState();
    showToast("Coupon FRESH10 (10% off) applied!");
  });

  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    clearSearchBtn.classList.toggle("hidden", !state.search);
    if (state.route !== "home") {
      state.route = "home";
      window.location.hash = "home";
      renderCurrentView();
    } else {
      renderHome();
    }
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.search = "";
    clearSearchBtn.classList.add("hidden");
    renderHome();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderHome();
  });

  window.addEventListener("hashchange", () => {
    syncRouteFromHash();
    renderCurrentView();
  });

  // Init
  loadState();
  syncRouteFromHash();
  renderCurrentView();
})();
