const PRODUCTS = [
  {
    id: "campera-polar",
    title: "CAMPERA POLAR INFANTIL VERDE",
    brand: "POLAR CLUB",
    category: "ninos",
    tags: ["nuevo", "ninos", "ninas"],
    price: 31500,
    oldPrice: 36900,
    sizes: ["4", "6", "8", "10", "12"],
    image: "assets/campera-polar.jpg",
  },
  {
    id: "zapatillas-urbanas",
    title: "ZAPATILLAS URBANAS KIDS BLANCAS",
    brand: "URBAN JR.",
    category: "ninos",
    tags: ["nuevo", "ninos", "ninas"],
    price: 62000,
    oldPrice: null,
    sizes: ["26", "28", "30", "32", "34"],
    image: "assets/zapatillas-urbanas.jpg",
  },
  {
    id: "gorrito-osito",
    title: "GORRITO DE LANA OSITO",
    brand: "OSITO BABY",
    category: "bebes",
    tags: ["nuevo", "bebes", "accesorios"],
    price: 5600,
    oldPrice: null,
    sizes: ["0-6M", "6-12M", "12-24M"],
    image: "assets/gorrito-osito.jpg",
  },
  {
    id: "campera-puffer",
    title: "CAMPERA PUFFER ROSA PASTEL",
    brand: "POLAR CLUB",
    category: "ninas",
    tags: ["nuevo", "ninas", "ofertas"],
    price: 59200,
    oldPrice: 74000,
    sizes: ["4", "6", "8", "10"],
    image: "assets/campera-puffer.jpg",
  },
  {
    id: "remera-dino",
    title: "REMERA DINO AVENTURERO",
    brand: "DINO KIDS",
    category: "ninos",
    tags: ["nuevo", "ninos", "ofertas"],
    price: 9800,
    oldPrice: 12300,
    sizes: ["2", "4", "6", "8"],
    image: "assets/remera-dino.jpg",
  },
  {
    id: "jean-mom",
    title: "JEAN MOM CELESTE INFANTIL",
    brand: "DENIM STUDIO",
    category: "ninas",
    tags: ["nuevo", "ninas", "ninos"],
    price: 38000,
    oldPrice: null,
    sizes: ["4", "6", "8", "10", "12"],
    image: "assets/jean-mom.jpg",
  },
];

const state = {
  filter: "nuevo",
  brand: null,
  query: "",
  pageIndex: 0,
  cart: [],
  activeProduct: null,
  selectedSize: null,
};

const els = {
  productsGrid: document.getElementById("productsGrid"),
  sectionTitle: document.getElementById("sectionTitle"),
  activeFilterBar: document.getElementById("activeFilterBar"),
  activeFilterLabel: document.getElementById("activeFilterLabel"),
  clearFilterBtn: document.getElementById("clearFilterBtn"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  carouselDots: document.getElementById("carouselDots"),
  searchForm: document.getElementById("searchForm"),
  searchInput: document.getElementById("searchInput"),
  navList: document.getElementById("navList"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  brandReset: document.getElementById("brandReset"),
  cartTrigger: document.getElementById("cartTrigger"),
  cartCount: document.getElementById("cartCount"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartItems: document.getElementById("cartItems"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartShippingNote: document.getElementById("cartShippingNote"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  productModal: document.getElementById("productModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalImage: document.getElementById("modalImage"),
  modalBrand: document.getElementById("modalBrand"),
  modalTitle: document.getElementById("modalTitle"),
  modalPrice: document.getElementById("modalPrice"),
  modalOldPrice: document.getElementById("modalOldPrice"),
  modalInstallments: document.getElementById("modalInstallments"),
  modalSizes: document.getElementById("modalSizes"),
  modalAddBtn: document.getElementById("modalAddBtn"),
  toast: document.getElementById("toast"),
};

function formatPrice(value) {
  return `$ ${value.toLocaleString("es-AR")}`;
}

function getPerPage() {
  if (window.innerWidth <= 720) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 4;
}

function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    if (state.brand && p.brand !== state.brand) return false;
    if (state.filter && state.filter !== "todos" && !p.tags.includes(state.filter)) {
      return false;
    }
    if (state.query) {
      const q = state.query.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

const SECTION_TITLES = {
  nuevo: "NUEVOS PRODUCTOS",
  todos: "CATÁLOGO COMPLETO",
  bebes: "BEBÉS (0-2 AÑOS)",
  ninas: "NIÑAS",
  ninos: "NIÑOS",
  accesorios: "ACCESORIOS",
  ofertas: "OFERTAS ESPECIALES",
};

function renderCatalog() {
  const filtered = getFilteredProducts();
  const perPage = getPerPage();
  const maxStart = Math.max(0, filtered.length - perPage);
  if (state.pageIndex > maxStart) state.pageIndex = maxStart;

  if (state.brand) {
    els.sectionTitle.textContent = state.brand;
  } else {
    els.sectionTitle.textContent = SECTION_TITLES[state.filter] || "NUEVOS PRODUCTOS";
  }

  const hasCustomFilter = Boolean(state.brand || state.query || state.filter !== "nuevo");
  els.activeFilterBar.hidden = !hasCustomFilter;
  if (hasCustomFilter) {
    const parts = [];
    if (state.brand) parts.push(`Marca: ${state.brand}`);
    if (state.filter !== "nuevo") parts.push(`Categoría: ${SECTION_TITLES[state.filter] || state.filter}`);
    if (state.query) parts.push(`Búsqueda: "${state.query}"`);
    els.activeFilterLabel.textContent = `${filtered.length} producto(s) · ${parts.join(" · ")}`;
  }

  els.productsGrid.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No encontramos prendas con ese filtro.";
    els.productsGrid.appendChild(empty);
  } else {
    const visible = filtered.slice(state.pageIndex, state.pageIndex + perPage);
    visible.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.setAttribute("role", "listitem");

      let badgeHtml = "";
      if (product.oldPrice) {
        const pct = Math.round((1 - product.price / product.oldPrice) * 100);
        badgeHtml = `<span class="product-tag is-offer">-${pct}%</span>`;
      } else if (state.filter === "nuevo") {
        badgeHtml = `<span class="product-tag is-new">NUEVO</span>`;
      }

      const oldPriceHtml = product.oldPrice
        ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>`
        : "";

      card.innerHTML = `
        ${badgeHtml}
        <div class="product-image-wrap" data-open="${product.id}">
          <img src="${product.image}" alt="${product.title}">
          <button type="button" class="quick-add-btn" data-quick-add="${product.id}">
            + AGREGAR AL CARRITO
          </button>
        </div>
        <h3 class="product-title" data-open="${product.id}">${product.title}</h3>
        <div class="product-price-wrap">
          <span class="product-price">${formatPrice(product.price)}</span>
          ${oldPriceHtml}
        </div>
      `;
      els.productsGrid.appendChild(card);
    });
  }

  els.prevBtn.disabled = state.pageIndex <= 0;
  els.nextBtn.disabled = state.pageIndex >= maxStart;
  renderDots(filtered.length, perPage);
}

function renderDots(total, perPage) {
  els.carouselDots.innerHTML = "";
  const steps = Math.max(1, total - perPage + 1);
  if (steps <= 1) return;

  for (let i = 0; i < steps; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `carousel-dot${i === state.pageIndex ? " is-active" : ""}`;
    dot.setAttribute("aria-label", `Mostrar posición ${i + 1}`);
    dot.addEventListener("click", () => {
      state.pageIndex = i;
      renderCatalog();
    });
    els.carouselDots.appendChild(dot);
  }
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2600);
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.activeProduct = product;
  state.selectedSize = product.sizes[0];

  els.modalImage.src = product.image;
  els.modalImage.alt = product.title;
  els.modalBrand.textContent = product.brand;
  els.modalTitle.textContent = product.title;
  els.modalPrice.textContent = formatPrice(product.price);

  if (product.oldPrice) {
    els.modalOldPrice.textContent = formatPrice(product.oldPrice);
    els.modalOldPrice.hidden = false;
  } else {
    els.modalOldPrice.hidden = true;
  }

  const cuota = Math.ceil(product.price / 3);
  els.modalInstallments.textContent = `3 cuotas sin interés de ${formatPrice(cuota)}`;

  els.modalSizes.innerHTML = "";
  product.sizes.forEach((size) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `size-btn${size === state.selectedSize ? " is-selected" : ""}`;
    btn.textContent = size;
    btn.addEventListener("click", () => {
      state.selectedSize = size;
      els.modalSizes.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
    });
    els.modalSizes.appendChild(btn);
  });

  els.productModal.hidden = false;
  els.productModal.setAttribute("aria-hidden", "false");
  els.closeModalBtn.focus();
}

function closeProductModal() {
  els.productModal.hidden = true;
  els.productModal.setAttribute("aria-hidden", "true");
}

function addToCart(product, size) {
  const chosenSize = size || product.sizes[0];
  const existing = state.cart.find((item) => item.id === product.id && item.size === chosenSize);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      size: chosenSize,
      qty: 1,
    });
  }
  renderCart();
  showToast(`Agregaste ${product.title} (Talle ${chosenSize})`);
}

function renderCart() {
  const totalCount = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  els.cartCount.textContent = totalCount;
  els.cartCount.dataset.empty = totalCount === 0 ? "true" : "false";
  els.cartSubtotal.textContent = formatPrice(subtotal);

  if (subtotal >= 80000) {
    els.cartShippingNote.textContent = "¡Tenés envío gratis en este pedido!";
  } else if (subtotal > 0) {
    els.cartShippingNote.textContent = `Te faltan ${formatPrice(80000 - subtotal)} para envío gratis`;
  } else {
    els.cartShippingNote.textContent = "Envío gratis desde $ 80.000";
  }

  els.cartItems.innerHTML = "";
  if (state.cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "cart-empty";
    empty.textContent = "Todavía no hay prendas en tu carrito.";
    els.cartItems.appendChild(empty);
    els.checkoutBtn.disabled = true;
    return;
  }

  els.checkoutBtn.disabled = false;
  state.cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div>
        <p class="cart-item-title">${item.title}</p>
        <div class="cart-item-meta">Talle: ${item.size}</div>
        <div class="qty-controls">
          <button type="button" data-qty-dec="${index}" aria-label="Restar cantidad">-</button>
          <span>${item.qty}</span>
          <button type="button" data-qty-inc="${index}" aria-label="Sumar cantidad">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
        <button type="button" class="remove-item-btn" data-remove="${index}">Quitar</button>
      </div>
    `;
    els.cartItems.appendChild(row);
  });
}

function openCart() {
  els.cartBackdrop.hidden = false;
  els.cartDrawer.hidden = false;
  els.cartBackdrop.setAttribute("aria-hidden", "false");
  els.closeCartBtn.focus();
}

function closeCart() {
  els.cartBackdrop.hidden = true;
  els.cartDrawer.hidden = true;
  els.cartBackdrop.setAttribute("aria-hidden", "true");
}

function resetFilters() {
  state.filter = "nuevo";
  state.brand = null;
  state.query = "";
  state.pageIndex = 0;
  els.searchInput.value = "";
  document.querySelectorAll(".nav-item[data-filter]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === "nuevo");
  });
  renderCatalog();
}

/* Eventos */
els.prevBtn.addEventListener("click", () => {
  if (state.pageIndex > 0) {
    state.pageIndex -= 1;
    renderCatalog();
  }
});

els.nextBtn.addEventListener("click", () => {
  const maxStart = Math.max(0, getFilteredProducts().length - getPerPage());
  if (state.pageIndex < maxStart) {
    state.pageIndex += 1;
    renderCatalog();
  }
});

els.productsGrid.addEventListener("click", (e) => {
  const quickBtn = e.target.closest("[data-quick-add]");
  if (quickBtn) {
    e.stopPropagation();
    const product = PRODUCTS.find((p) => p.id === quickBtn.dataset.quickAdd);
    if (product) addToCart(product, product.sizes[0]);
    return;
  }

  const openTrigger = e.target.closest("[data-open]");
  if (openTrigger) {
    openProductModal(openTrigger.dataset.open);
  }
});

document.querySelectorAll(".nav-item[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.filter = btn.dataset.filter;
    state.brand = null;
    state.pageIndex = 0;
    document.querySelectorAll(".nav-item[data-filter]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    els.navList.classList.remove("is-open");
    els.mobileMenuBtn.setAttribute("aria-expanded", "false");
    renderCatalog();
  });
});

document.querySelectorAll("[data-brand]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.brand = btn.dataset.brand;
    state.filter = "todos";
    state.pageIndex = 0;
    document.querySelectorAll(".nav-item[data-filter]").forEach((b) => b.classList.remove("is-active"));
    els.navList.classList.remove("is-open");
    renderCatalog();
    document.getElementById("sectionTitle").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

els.searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.query = els.searchInput.value.trim();
  state.filter = "todos";
  state.pageIndex = 0;
  renderCatalog();
});

els.searchInput.addEventListener("input", () => {
  if (!els.searchInput.value.trim() && state.query) {
    state.query = "";
    renderCatalog();
  }
});

els.clearFilterBtn.addEventListener("click", resetFilters);
els.brandReset.addEventListener("click", (e) => {
  e.preventDefault();
  resetFilters();
});

els.mobileMenuBtn.addEventListener("click", () => {
  const isOpen = els.navList.classList.toggle("is-open");
  els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

els.closeModalBtn.addEventListener("click", closeProductModal);
els.productModal.addEventListener("click", (e) => {
  if (e.target === els.productModal) closeProductModal();
});

els.modalAddBtn.addEventListener("click", () => {
  if (state.activeProduct) {
    addToCart(state.activeProduct, state.selectedSize);
    closeProductModal();
    openCart();
  }
});

els.cartTrigger.addEventListener("click", openCart);
els.closeCartBtn.addEventListener("click", closeCart);
els.cartBackdrop.addEventListener("click", closeCart);

els.cartItems.addEventListener("click", (e) => {
  const dec = e.target.closest("[data-qty-dec]");
  const inc = e.target.closest("[data-qty-inc]");
  const rem = e.target.closest("[data-remove]");

  if (dec) {
    const idx = Number(dec.dataset.qtyDec);
    if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
    else state.cart.splice(idx, 1);
    renderCart();
  } else if (inc) {
    const idx = Number(inc.dataset.qtyInc);
    state.cart[idx].qty += 1;
    renderCart();
  } else if (rem) {
    const idx = Number(rem.dataset.remove);
    state.cart.splice(idx, 1);
    renderCart();
  }
});

els.checkoutBtn.addEventListener("click", () => {
  if (state.cart.length === 0) return;
  const orderCode = `MM-${Math.floor(100000 + Math.random() * 900000)}`;
  state.cart = [];
  renderCart();
  closeCart();
  showToast(`¡Compra confirmada! Orden ${orderCode}`);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!els.productModal.hidden) closeProductModal();
    if (!els.cartDrawer.hidden) closeCart();
  }
});

window.addEventListener("resize", renderCatalog);

renderCatalog();
renderCart();
