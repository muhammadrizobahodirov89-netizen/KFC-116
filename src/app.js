const MENU_ITEMS = [
  {
    id: 'bayram-basket',
    name: "Bayram Basket (24 bo'lak)",
    category: 'Basketlar',
    weight: '1 120 g',
    kcal: '2 450 kkal',
    price: 169000,
    popularRank: 1,
    hasSpice: true,
    hasAddons: true,
    image: '/src/assets/images/hero_kfc_bucket_feast_1796272220048.jpg',
    description:
      "Katta davra uchun 12 ta qarsildoq oyoqcha, 12 ta achchiq qanotcha va 2 ta maxsus sous.",
  },
  {
    id: 'oilaviy-basket',
    name: "Oilaviy Basket (16 bo'lak)",
    category: 'Basketlar',
    weight: '760 g',
    kcal: '1 680 kkal',
    price: 119000,
    popularRank: 2,
    hasSpice: true,
    hasAddons: true,
    image: '/src/assets/images/kfc_basket_16_1796272220789.jpg',
    description:
      "8 ta oltin rangli tovuq soni va 8 ta shirali qanotcha — oilaviy kechki ovqat uchun.",
  },
  {
    id: 'zinger-burger',
    name: 'Zinger Burger',
    category: 'Burgerlar',
    weight: '245 g',
    kcal: '540 kkal',
    price: 34000,
    popularRank: 3,
    hasSpice: true,
    hasAddons: true,
    image: '/src/assets/images/kfc_zinger_burger_1796272220936.jpg',
    description:
      "Qarsildoq tovuq filesi, eritilgan Cheddar pishlog'i, yangi salat bargi va mayin sous.",
  },
  {
    id: 'original-tvister',
    name: 'Original Tvister',
    category: 'Tvisterlar',
    weight: '230 g',
    kcal: '490 kkal',
    price: 29000,
    popularRank: 4,
    hasSpice: true,
    hasAddons: true,
    image: '/src/assets/images/kfc_twister_wrap_1796272221628.jpg',
    description:
      "Qizdirilgan bug'doy lavashi ichida tillarang tovuq bo'laklari, pomidor va sarimsoq sousi.",
  },
  {
    id: 'qanotchalar-fri',
    name: 'Qarsildoq Qanotchalar & Fri',
    category: 'Qanotchalar',
    weight: '390 g',
    kcal: '820 kkal',
    price: 44000,
    popularRank: 5,
    hasSpice: true,
    hasAddons: true,
    image: '/src/assets/images/kfc_wings_fries_1796272221962.jpg',
    description:
      "8 dona ziravorli qanotcha, dengiz tuzi sepilgan kartoshka fri va ikki xil sous.",
  },
  {
    id: 'katta-kombo',
    name: 'Katta Kombo Boks',
    category: 'Kombo',
    weight: '560 g',
    kcal: '1 120 kkal',
    price: 59000,
    popularRank: 6,
    hasSpice: true,
    hasAddons: true,
    image: '/src/assets/images/kfc_combo_box_1796272222238.jpg',
    description:
      "Tovuq burgeri, 2 ta qarsildoq tenders, o'rta kartoshka fri va muzdek kola to'plami.",
  },
  {
    id: 'kartoshka-fri',
    name: 'Qarsildoq Kartoshka Fri (Katta)',
    category: 'Gazaklar',
    weight: '165 g',
    kcal: '410 kkal',
    price: 18000,
    popularRank: 7,
    hasSpice: false,
    hasAddons: true,
    svgType: 'fries',
    description:
      "Tashqi qismi qarsildoq, ichi yumshoq tillarang kartoshka bo'laklari mayda tuz bilan.",
  },
  {
    id: 'muzdek-kola',
    name: 'Muzdek Kola (0.5 L)',
    category: 'Gazaklar',
    weight: '500 ml',
    kcal: '210 kkal',
    price: 11000,
    popularRank: 8,
    hasSpice: false,
    hasAddons: false,
    svgType: 'drink',
    description:
      "Qarsildoq tovuq taomlari bilan ideal uyg'unlashadigan yaxna gazli ichimlik.",
  },
  {
    id: 'souslar-toplami',
    name: "Maxsus Souslar To'plami (3 xil)",
    category: 'Gazaklar',
    weight: '90 g',
    kcal: '190 kkal',
    price: 9000,
    popularRank: 9,
    hasSpice: false,
    hasAddons: false,
    svgType: 'sauces',
    description:
      "Sarimsoqli, achchiq chili va tutunli barbekyu souslari bir to'plamda.",
  },
];

const BRANCHES = [
  {
    id: 'Chilonzor — Bunyodkor 15',
    name: 'Chilonzor filiali',
    address: "Bunyodkor ko'chasi, 15 (Chilonzor metrosi)",
    hours: '09:00 – 23:45',
  },
  {
    id: 'Amir Temur — Shoh ko\'chasi 48',
    name: 'Amir Temur filiali',
    address: "Amir Temur shoh ko'chasi, 48",
    hours: '09:00 – 23:45',
  },
  {
    id: 'Tashkent City — Boulevard 4',
    name: 'Tashkent City filiali',
    address: "Tashkent City Boulevard, 4-bino",
    hours: '10:00 – 23:45',
  },
  {
    id: 'Samarqand Darvoza — Qoratosh 5A',
    name: 'Samarqand Darvoza',
    address: "Qoratosh ko'chasi, 5A (3-qavat)",
    hours: '10:00 – 23:00',
  },
];

const DELIVERY_FEE = 15000;
const FREE_DELIVERY_THRESHOLD = 150000;
const STORAGE_KEY = 'kfc_uz_cart_v1';

const state = {
  category: 'Barchasi',
  search: '',
  sort: 'featured',
  cart: loadCart(),
  promoApplied: false,
  deliveryMethod: 'delivery',
  selectedBranch: BRANCHES[0].id,
  pdpItemId: null,
  pdpSpice: 'Original',
  pdpQty: 1,
};

let toastTimer = null;

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota errors
  }
}

function formatPrice(amount) {
  return `${Math.round(amount).toLocaleString('ru-RU').replace(/,/g, ' ')} so'm`;
}

function createCulinarySvg(svgType) {
  const wrapper = document.createElement('div');
  wrapper.className = 'card-svg-art';

  if (svgType === 'fries') {
    wrapper.innerHTML = `
      <svg width="160" height="120" viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <rect x="48" y="18" width="12" height="54" rx="4" fill="#EAB308" transform="rotate(-8 48 18)" />
        <rect x="64" y="12" width="12" height="60" rx="4" fill="#FACC15" />
        <rect x="80" y="10" width="12" height="62" rx="4" fill="#EAB308" />
        <rect x="96" y="16" width="12" height="56" rx="4" fill="#FACC15" transform="rotate(7 96 16)" />
        <path d="M40 46H120L110 106C109 110 105 112 101 112H59C55 112 51 110 50 106L40 46Z" fill="#D91B24" />
        <path d="M56 46H70L67 112H58L56 46Z" fill="#FFFFFF" opacity="0.92" />
        <path d="M90 46H104L102 112H93L90 46Z" fill="#FFFFFF" opacity="0.92" />
      </svg>`;
  } else if (svgType === 'drink') {
    wrapper.innerHTML = `
      <svg width="160" height="120" viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <path d="M88 8L96 34" stroke="#D91B24" stroke-width="6" stroke-linecap="round" />
        <rect x="54" y="28" width="52" height="10" rx="4" fill="#18181B" />
        <path d="M58 38H102L96 108C95.5 111 93 113 90 113H70C67 113 64.5 111 64 108L58 38Z" fill="#27272A" />
        <path d="M60 52H100L97 86H63L60 52Z" fill="#D91B24" />
        <rect x="68" y="42" width="10" height="10" rx="2" fill="#FFFFFF" opacity="0.35" transform="rotate(12 68 42)" />
        <rect x="82" y="44" width="9" height="9" rx="2" fill="#FFFFFF" opacity="0.3" transform="rotate(-10 82 44)" />
      </svg>`;
  } else {
    wrapper.innerHTML = `
      <svg width="160" height="120" viewBox="0 0 160 120" fill="none" aria-hidden="true">
        <circle cx="46" cy="70" r="24" fill="#FFFFFF" stroke="#E4E4E7" stroke-width="2" />
        <circle cx="46" cy="70" r="17" fill="#FDE68A" />
        <circle cx="80" cy="48" r="24" fill="#FFFFFF" stroke="#E4E4E7" stroke-width="2" />
        <circle cx="80" cy="48" r="17" fill="#DC2626" />
        <circle cx="114" cy="70" r="24" fill="#FFFFFF" stroke="#E4E4E7" stroke-width="2" />
        <circle cx="114" cy="70" r="17" fill="#9A3412" />
      </svg>`;
  }

  return wrapper;
}

function createMediaElement(item, imgClass) {
  if (item.svgType) {
    return createCulinarySvg(item.svgType);
  }

  const img = document.createElement('img');
  img.src = item.image;
  img.alt = item.name;
  img.className = imgClass;
  img.referrerPolicy = 'no-referrer';
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    const fallback = document.createElement('div');
    fallback.className = 'img-fallback';
    const label = document.createElement('span');
    label.textContent = item.name;
    fallback.appendChild(label);
    img.replaceWith(fallback);
  });
  return img;
}

function getFilteredItems() {
  const query = state.search.trim().toLowerCase();
  const list = MENU_ITEMS.filter((item) => {
    const matchCategory = state.category === 'Barchasi' || item.category === state.category;
    const matchSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else {
    list.sort((a, b) => a.popularRank - b.popularRank);
  }

  return list;
}

function renderCatalog() {
  const grid = document.getElementById('product-grid');
  const emptyState = document.getElementById('empty-state');
  const items = getFilteredItems();

  grid.replaceChildren();

  if (items.length === 0) {
    grid.classList.add('hidden');
    emptyState.classList.remove('hidden');
    return;
  }

  grid.classList.remove('hidden');
  emptyState.classList.add('hidden');

  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const mediaBox = document.createElement('div');
    mediaBox.className = 'card-media';
    mediaBox.setAttribute('role', 'button');
    mediaBox.setAttribute('tabindex', '0');
    mediaBox.setAttribute('aria-label', `${item.name} haqida batafsil`);
    mediaBox.appendChild(createMediaElement(item, 'card-img'));
    mediaBox.addEventListener('click', () => openPdpModal(item.id));
    mediaBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPdpModal(item.id);
      }
    });

    const body = document.createElement('div');
    body.className = 'card-body';

    const meta = document.createElement('p');
    meta.className = 'card-meta';
    meta.textContent = `${item.category} · ${item.weight} · ${item.kcal}`;

    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'card-title-btn';
    titleBtn.textContent = item.name;
    titleBtn.addEventListener('click', () => openPdpModal(item.id));

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = item.description;

    const footer = document.createElement('div');
    footer.className = 'card-footer';

    const price = document.createElement('span');
    price.className = 'card-price';
    price.textContent = formatPrice(item.price);

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'card-add-btn';
    addBtn.textContent = "+ Qo'shish";
    addBtn.addEventListener('click', () => {
      addToCart({
        itemId: item.id,
        spice: item.hasSpice ? 'Original' : '',
        addons: [],
        qty: 1,
      });
      showToast(`${item.name} savatga qo'shildi`);
    });

    footer.append(price, addBtn);
    body.append(meta, titleBtn, desc, footer);
    card.append(mediaBox, body);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}

function renderBranches() {
  const listEl = document.getElementById('branch-list');
  listEl.replaceChildren();

  BRANCHES.forEach((branch) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `branch-card${state.selectedBranch === branch.id ? ' selected' : ''}`;
    btn.addEventListener('click', () => {
      state.selectedBranch = branch.id;
      const selectEl = document.getElementById('pickup-branch');
      if (selectEl instanceof HTMLSelectElement) {
        selectEl.value = branch.id;
      }
      renderBranches();
      showToast(`${branch.name} tanlandi`);
    });

    const left = document.createElement('div');
    const name = document.createElement('span');
    name.className = 'branch-name';
    name.textContent = branch.name;

    const addr = document.createElement('span');
    addr.className = 'branch-addr';
    addr.textContent = branch.address;
    left.append(name, addr);

    const hours = document.createElement('span');
    hours.className = 'branch-hours';
    hours.textContent = branch.hours;

    btn.append(left, hours);
    listEl.appendChild(btn);
  });
}

function openPdpModal(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;

  state.pdpItemId = itemId;
  state.pdpSpice = item.hasSpice ? 'Original' : '';
  state.pdpQty = 1;

  const mediaEl = document.getElementById('pdp-media');
  mediaEl.replaceChildren(createMediaElement(item, ''));

  document.getElementById('pdp-meta').textContent = `${item.category} · ${item.weight} · ${item.kcal}`;
  document.getElementById('pdp-title').textContent = item.name;
  document.getElementById('pdp-desc').textContent = item.description;
  document.getElementById('pdp-qty-value').textContent = '1';

  const spiceGroup = document.getElementById('pdp-spice-options').closest('.pdp-option-group');
  if (spiceGroup) {
    spiceGroup.classList.toggle('hidden', !item.hasSpice);
  }
  document.querySelectorAll('.spice-btn').forEach((btn) => {
    const isOrig = btn.getAttribute('data-spice') === 'Original';
    btn.classList.toggle('active', isOrig);
  });

  const addonsGroup = document.getElementById('pdp-addons').closest('.pdp-option-group');
  if (addonsGroup) {
    addonsGroup.classList.toggle('hidden', !item.hasAddons);
  }
  document.querySelectorAll('#pdp-addons input[type="checkbox"]').forEach((cb) => {
    if (cb instanceof HTMLInputElement) {
      cb.checked = false;
    }
  });

  updatePdpTotal();

  const backdrop = document.getElementById('pdp-backdrop');
  backdrop.classList.remove('hidden');
  backdrop.setAttribute('aria-hidden', 'false');
}

function closePdpModal() {
  const backdrop = document.getElementById('pdp-backdrop');
  backdrop.classList.add('hidden');
  backdrop.setAttribute('aria-hidden', 'true');
  state.pdpItemId = null;
}

function getSelectedPdpAddons() {
  const selected = [];
  document.querySelectorAll('#pdp-addons input[type="checkbox"]:checked').forEach((cb) => {
    if (cb instanceof HTMLInputElement) {
      selected.push({
        id: cb.value,
        label: cb.dataset.label || cb.value,
        price: Number(cb.dataset.price || 0),
      });
    }
  });
  return selected;
}

function updatePdpTotal() {
  const item = MENU_ITEMS.find((m) => m.id === state.pdpItemId);
  if (!item) return;

  const addonsTotal = getSelectedPdpAddons().reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + addonsTotal;
  const total = unitPrice * state.pdpQty;
  document.getElementById('pdp-total-price').textContent = formatPrice(total);
}

function addToCart({ itemId, spice, addons, qty }) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;

  const addonKey = addons.map((a) => a.id).sort().join(',');
  const signature = `${itemId}__${spice}__${addonKey}`;
  const existing = state.cart.find((entry) => entry.signature === signature);

  if (existing) {
    existing.qty += qty;
  } else {
    const addonsPrice = addons.reduce((sum, a) => sum + a.price, 0);
    state.cart.push({
      signature,
      itemId,
      name: item.name,
      unitPrice: item.price + addonsPrice,
      spice,
      addons: addons.map((a) => a.label),
      qty,
    });
  }

  saveCart();
  updateCartUi();
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);
  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  let delivery = 0;
  if (subtotal > 0 && state.deliveryMethod === 'delivery' && discountedSubtotal < FREE_DELIVERY_THRESHOLD) {
    delivery = DELIVERY_FEE;
  }

  return {
    subtotal,
    discount,
    delivery,
    total: discountedSubtotal + delivery,
    itemCount: state.cart.reduce((sum, entry) => sum + entry.qty, 0),
  };
}

function updateCartUi() {
  const totals = calculateTotals();
  document.getElementById('header-cart-count').textContent = String(totals.itemCount);

  const emptyEl = document.getElementById('cart-empty');
  const filledEl = document.getElementById('cart-filled');
  const footerEl = document.getElementById('drawer-footer');
  const listEl = document.getElementById('cart-items-list');

  if (state.cart.length === 0) {
    emptyEl.classList.remove('hidden');
    filledEl.classList.add('hidden');
    footerEl.classList.add('hidden');
    listEl.replaceChildren();
    return;
  }

  emptyEl.classList.add('hidden');
  filledEl.classList.remove('hidden');
  footerEl.classList.remove('hidden');

  listEl.replaceChildren();
  state.cart.forEach((entry) => {
    const menuItem = MENU_ITEMS.find((m) => m.id === entry.itemId);
    const row = document.createElement('div');
    row.className = 'cart-item';

    const thumb = document.createElement('div');
    thumb.className = 'cart-item-thumb';
    if (menuItem) {
      thumb.appendChild(createMediaElement(menuItem, ''));
    }

    const content = document.createElement('div');
    const top = document.createElement('div');
    top.className = 'cart-item-top';

    const name = document.createElement('p');
    name.className = 'cart-item-name';
    name.textContent = entry.name;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'cart-item-remove';
    removeBtn.textContent = "O'chirish";
    removeBtn.addEventListener('click', () => {
      state.cart = state.cart.filter((c) => c.signature !== entry.signature);
      saveCart();
      updateCartUi();
    });

    top.append(name, removeBtn);

    const optsText = [entry.spice, ...entry.addons].filter(Boolean).join(' · ');
    const opts = document.createElement('p');
    opts.className = 'cart-item-opts';
    opts.textContent = optsText || 'Standart tayyorlash';

    const bottom = document.createElement('div');
    bottom.className = 'cart-item-bottom';

    const stepper = document.createElement('div');
    stepper.className = 'cart-stepper';

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.setAttribute('aria-label', 'Kamaytirish');
    minusBtn.textContent = '−';
    minusBtn.addEventListener('click', () => {
      if (entry.qty > 1) {
        entry.qty -= 1;
      } else {
        state.cart = state.cart.filter((c) => c.signature !== entry.signature);
      }
      saveCart();
      updateCartUi();
    });

    const qtySpan = document.createElement('span');
    qtySpan.textContent = String(entry.qty);

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.setAttribute('aria-label', "Ko'paytirish");
    plusBtn.textContent = '+';
    plusBtn.addEventListener('click', () => {
      entry.qty += 1;
      saveCart();
      updateCartUi();
    });

    stepper.append(minusBtn, qtySpan, plusBtn);

    const linePrice = document.createElement('span');
    linePrice.className = 'cart-item-price';
    linePrice.textContent = formatPrice(entry.unitPrice * entry.qty);

    bottom.append(stepper, linePrice);
    content.append(top, opts, bottom);
    row.append(thumb, content);
    listEl.appendChild(row);
  });

  document.getElementById('subtotal-val').textContent = formatPrice(totals.subtotal);

  const discountRow = document.getElementById('discount-row');
  if (state.promoApplied && totals.discount > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('discount-val').textContent = `-${formatPrice(totals.discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }

  const deliveryVal = document.getElementById('delivery-val');
  if (state.deliveryMethod === 'pickup') {
    deliveryVal.textContent = 'Bepul (Olib ketish)';
  } else if (totals.delivery === 0) {
    deliveryVal.textContent = 'Bepul';
  } else {
    deliveryVal.textContent = formatPrice(totals.delivery);
  }

  document.getElementById('total-val').textContent = formatPrice(totals.total);
}

function setDrawerView(view) {
  const itemsView = document.getElementById('cart-items-view');
  const checkoutView = document.getElementById('checkout-view');
  const successView = document.getElementById('order-success-view');
  const proceedBtn = document.getElementById('proceed-checkout-btn');
  const submitBtn = document.getElementById('submit-order-btn');
  const footerEl = document.getElementById('drawer-footer');
  const titleEl = document.getElementById('cart-drawer-title');

  itemsView.classList.toggle('hidden', view !== 'cart');
  checkoutView.classList.toggle('hidden', view !== 'checkout');
  successView.classList.toggle('hidden', view !== 'success');

  if (view === 'cart') {
    titleEl.textContent = 'Savat';
    proceedBtn.classList.remove('hidden');
    submitBtn.classList.add('hidden');
    footerEl.classList.toggle('hidden', state.cart.length === 0);
  } else if (view === 'checkout') {
    titleEl.textContent = 'Buyurtmani rasmiylashtirish';
    proceedBtn.classList.add('hidden');
    submitBtn.classList.remove('hidden');
    footerEl.classList.remove('hidden');
  } else {
    titleEl.textContent = 'Buyurtma qabul qilindi';
    footerEl.classList.add('hidden');
  }
}

function openCartDrawer() {
  setDrawerView('cart');
  updateCartUi();
  document.getElementById('cart-backdrop').classList.remove('hidden');
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.remove('hidden');
  document.getElementById('cart-backdrop').setAttribute('aria-hidden', 'false');
}

function closeCartDrawer() {
  document.getElementById('cart-backdrop').classList.add('hidden');
  document.getElementById('cart-drawer').classList.add('hidden');
  document.getElementById('cart-backdrop').setAttribute('aria-hidden', 'true');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2400);
}

function initEvents() {
  // Promo bar dismiss
  document.getElementById('close-promo-btn').addEventListener('click', () => {
    document.getElementById('promo-bar').classList.add('hidden');
  });

  // Top nav Kombo jump
  document.querySelectorAll('[data-jump-category]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetCat = link.getAttribute('data-jump-category');
      if (targetCat) {
        state.category = targetCat;
        document.querySelectorAll('#category-tabs .tab-btn').forEach((btn) => {
          const active = btn.getAttribute('data-category') === targetCat;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        renderCatalog();
        document.getElementById('menyu').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Hero featured bucket button
  document.getElementById('hero-featured-btn').addEventListener('click', () => {
    openPdpModal('bayram-basket');
  });

  // Category tabs
  document.querySelectorAll('#category-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.getAttribute('data-category') || 'Barchasi';
      document.querySelectorAll('#category-tabs .tab-btn').forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle('active', isCurrent);
        other.setAttribute('aria-selected', String(isCurrent));
      });
      renderCatalog();
    });
  });

  // Search & Sort
  document.getElementById('search-input').addEventListener('input', (e) => {
    if (e.target instanceof HTMLInputElement) {
      state.search = e.target.value;
      renderCatalog();
    }
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
    if (e.target instanceof HTMLSelectElement) {
      state.sort = e.target.value;
      renderCatalog();
    }
  });

  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.category = 'Barchasi';
    state.search = '';
    state.sort = 'featured';
    const searchEl = document.getElementById('search-input');
    const sortEl = document.getElementById('sort-select');
    if (searchEl instanceof HTMLInputElement) searchEl.value = '';
    if (sortEl instanceof HTMLSelectElement) sortEl.value = 'featured';
    document.querySelectorAll('#category-tabs .tab-btn').forEach((btn) => {
      const isAll = btn.getAttribute('data-category') === 'Barchasi';
      btn.classList.toggle('active', isAll);
      btn.setAttribute('aria-selected', String(isAll));
    });
    renderCatalog();
  });

  // PDP Modal Events
  document.getElementById('pdp-close-btn').addEventListener('click', closePdpModal);
  document.getElementById('pdp-backdrop').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      closePdpModal();
    }
  });

  document.querySelectorAll('.spice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pdpSpice = btn.getAttribute('data-spice') || 'Original';
      document.querySelectorAll('.spice-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('pdp-addons').addEventListener('change', updatePdpTotal);

  document.getElementById('pdp-qty-minus').addEventListener('click', () => {
    if (state.pdpQty > 1) {
      state.pdpQty -= 1;
      document.getElementById('pdp-qty-value').textContent = String(state.pdpQty);
      updatePdpTotal();
    }
  });

  document.getElementById('pdp-qty-plus').addEventListener('click', () => {
    if (state.pdpQty < 20) {
      state.pdpQty += 1;
      document.getElementById('pdp-qty-value').textContent = String(state.pdpQty);
      updatePdpTotal();
    }
  });

  document.getElementById('pdp-add-btn').addEventListener('click', () => {
    const item = MENU_ITEMS.find((m) => m.id === state.pdpItemId);
    if (!item) return;

    addToCart({
      itemId: item.id,
      spice: item.hasSpice ? state.pdpSpice : '',
      addons: item.hasAddons ? getSelectedPdpAddons() : [],
      qty: state.pdpQty,
    });
    closePdpModal();
    showToast(`${item.name} savatga qo'shildi`);
  });

  // Cart Drawer Events
  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
  document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);
  document.getElementById('browse-menu-btn').addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('menyu').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('promo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('promo-input');
    const feedback = document.getElementById('promo-feedback');
    if (!(input instanceof HTMLInputElement)) return;

    const code = input.value.trim().toUpperCase();
    feedback.classList.remove('ok', 'err');

    if (code === 'KFC2026') {
      state.promoApplied = true;
      feedback.textContent = "KFC2026 qo'llandi — 10% chegirma berildi.";
      feedback.classList.add('ok');
      updateCartUi();
    } else {
      state.promoApplied = false;
      feedback.textContent = "Noto'g'ri promo-kod. Amaldagi kod: KFC2026";
      feedback.classList.add('err');
      updateCartUi();
    }
  });

  document.getElementById('proceed-checkout-btn').addEventListener('click', () => {
    setDrawerView('checkout');
  });

  document.getElementById('back-to-cart-btn').addEventListener('click', () => {
    setDrawerView('cart');
  });

  // Delivery method toggle
  document.querySelectorAll('.delivery-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.deliveryMethod = btn.getAttribute('data-delivery') || 'delivery';
      document.querySelectorAll('.delivery-btn').forEach((b) => b.classList.toggle('active', b === btn));

      const isPickup = state.deliveryMethod === 'pickup';
      document.getElementById('delivery-address-group').classList.toggle('hidden', isPickup);
      document.getElementById('pickup-branch-group').classList.toggle('hidden', !isPickup);

      const addrInput = document.getElementById('customer-address');
      if (addrInput instanceof HTMLInputElement) {
        addrInput.required = !isPickup;
      }
      updateCartUi();
    });
  });

  // Checkout submit
  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const errorEl = document.getElementById('checkout-error');
    const nameInput = document.getElementById('customer-name');
    const phoneInput = document.getElementById('customer-phone');
    const addrInput = document.getElementById('customer-address');
    const branchSelect = document.getElementById('pickup-branch');
    const paymentRadio = document.querySelector('input[name="payment"]:checked');

    if (
      !(nameInput instanceof HTMLInputElement) ||
      !(phoneInput instanceof HTMLInputElement) ||
      !(addrInput instanceof HTMLInputElement) ||
      !(branchSelect instanceof HTMLSelectElement)
    ) {
      return;
    }

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const digits = phone.replace(/\D/g, '');
    const address = addrInput.value.trim();

    if (name.length < 2) {
      errorEl.textContent = 'Iltimos, ismingizni kiriting.';
      errorEl.classList.remove('hidden');
      nameInput.focus();
      return;
    }

    if (digits.length < 9) {
      errorEl.textContent = "To'g'ri telefon raqamini kiriting (masalan: +998 90 123 45 67).";
      errorEl.classList.remove('hidden');
      phoneInput.focus();
      return;
    }

    if (state.deliveryMethod === 'delivery' && address.length < 5) {
      errorEl.textContent = 'Yetkazib berish manzilini to‘liq kiriting.';
      errorEl.classList.remove('hidden');
      addrInput.focus();
      return;
    }

    errorEl.classList.add('hidden');
    const totals = calculateTotals();
    const orderNum = Math.floor(1000 + Math.random() * 8999);
    const paymentMethod =
      paymentRadio instanceof HTMLInputElement ? paymentRadio.value : 'Naqd pul';

    document.getElementById('receipt-order-id').textContent = `Buyurtma #KFC-${orderNum} tasdiqlandi`;
    document.getElementById('receipt-eta').textContent =
      state.deliveryMethod === 'pickup'
        ? `Taomingiz ${branchSelect.value} filialida 15 daqiqada tayyor bo'ladi.`
        : "Oshxonamiz buyurtmani qabul qildi. Kuryer 25 daqiqada yetkazib beradi.";

    const summaryEl = document.getElementById('receipt-summary');
    summaryEl.replaceChildren();

    const lines = [
      ['Mijoz', name],
      ['Telefon', phone],
      [
        state.deliveryMethod === 'pickup' ? 'Filial' : 'Manzil',
        state.deliveryMethod === 'pickup' ? branchSelect.value : address,
      ],
      ["To'lov usuli", paymentMethod],
      ['Jami summa', formatPrice(totals.total)],
    ];

    lines.forEach(([k, v]) => {
      const line = document.createElement('div');
      line.className = 'receipt-line';
      const keySpan = document.createElement('span');
      keySpan.textContent = k;
      const valStrong = document.createElement('strong');
      valStrong.textContent = v;
      line.append(keySpan, valStrong);
      summaryEl.appendChild(line);
    });

    state.cart = [];
    state.promoApplied = false;
    saveCart();
    updateCartUi();
    setDrawerView('success');
  });

  document.getElementById('new-order-btn').addEventListener('click', () => {
    closeCartDrawer();
  });

  // Escape key closes modal/drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePdpModal();
      closeCartDrawer();
    }
  });
}

function bootstrap() {
  renderCatalog();
  renderBranches();
  updateCartUi();
  initEvents();
}

bootstrap();
