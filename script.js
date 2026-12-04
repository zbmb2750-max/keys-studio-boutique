const PRODUCTS = [
  {
    id: 'ks-suit-01',
    category: 'suit',
    badgeEn: 'Suit Set',
    badgeHi: 'सूट सेट',
    nameEn: 'Mustard Chanderi Anarkali Suit',
    nameHi: 'मस्टर्ड चंदेरी अनारकली सूट',
    fabricEn: 'Chanderi silk kurta with mirror work & organza dupatta',
    fabricHi: 'मिरर वर्क चंदेरी सिल्क कुर्ता व ऑर्गेंज़ा दुपट्टा',
    price: 4250,
    mrp: 5400,
    image: 'assets/suit-mustard.jpg',
  },
  {
    id: 'ks-salwar-01',
    category: 'salwar',
    badgeEn: 'Salwar Suit',
    badgeHi: 'सलवार सूट',
    nameEn: 'Dusty Rose Gota-Patti Salwar',
    nameHi: 'डस्टी रोज़ गोटा-पट्टी सलवार सूट',
    fabricEn: 'Cotton-silk Punjabi salwar kameez with sheer dupatta',
    fabricHi: 'कॉटन-सिल्क पंजाबी सलवार कमीज़ व दुपट्टा',
    price: 3650,
    mrp: 4500,
    image: 'assets/salwar-rose.jpg',
  },
  {
    id: 'ks-saree-01',
    category: 'saree',
    badgeEn: 'Silk Saree',
    badgeHi: 'सिल्क साड़ी',
    nameEn: 'Crimson Banarasi Katan Saree',
    nameHi: 'क्रिमसन बनारसी कटान सिल्क साड़ी',
    fabricEn: 'Woven Banarasi silk saree with antique zari pallu & blouse piece',
    fabricHi: 'ज़री पल्लू के साथ बनारसी सिल्क साड़ी व ब्लाउज़ पीस',
    price: 5850,
    mrp: 7200,
    image: 'assets/saree-banarasi.jpg',
  },
  {
    id: 'ks-blouse-01',
    category: 'blouse',
    badgeEn: 'Designer Blouse',
    badgeHi: 'डिज़ाइनर ब्लाउज़',
    nameEn: 'Black Velvet Zardozi Blouse',
    nameHi: 'ब्लैक वेलवेट ज़रदोज़ी ब्लाउज़',
    fabricEn: 'Padded silk-velvet blouse with hand-worked gold zardozi',
    fabricHi: 'हैंड-वर्क गोल्ड ज़रदोज़ी पैडेड वेलवेट ब्लाउज़',
    price: 1850,
    mrp: 2450,
    image: 'assets/blouse-zardozi.jpg',
  },
];

const I18N = {
  en: {
    announcement: 'Festive Edit ’26 • Suits, Salwar Sets, Sarees & Blouses starting ₹1,850 • Free Custom Fitting',
    brandName: 'Keys Studio',
    brandSub: 'INDIAN BOUTIQUE & ATELIER',
    navCollections: 'Shop All',
    navTailoring: 'Tailoring Rates',
    navAtelier: 'Our Craft',
    navAppointment: 'Book Visit',
    bagLabel: 'Bag',
    heroEyebrow: 'KEYS STUDIO BOUTIQUE • CURATED INDIAN WEAR',
    heroTitle: 'Graceful Suits, Salwars, Sarees & Blouses.',
    heroDesc:
      'Handpicked Chanderi suits, Punjabi salwar sets, Banarasi silk sarees, and zardozi blouses — crafted with honest boutique pricing from ₹1,850 to ₹5,850.',
    heroCtaPrimary: 'Explore Collection',
    heroCtaSecondary: 'Order on WhatsApp',
    badge1: '✓ ₹1,850 – ₹5,850 Price Range',
    badge2: '✓ Ready-to-Ship & Custom Fit',
    badge3: '✓ Pan-India Delivery',
    colEyebrow: 'THE BOUTIQUE EDIT',
    colTitle: 'Shop Indian Wear',
    sortFeatured: 'Featured',
    sortLow: 'Price: Low to High',
    sortHigh: 'Price: High to Low',
    filterAll: 'All',
    filterSuit: 'Suits',
    filterSalwar: 'Salwar Sets',
    filterSaree: 'Sarees',
    filterBlouse: 'Blouses',
    tailorEyebrow: 'BESPOKE STITCHING & FINISHING',
    tailorTitle: 'Studio Tailoring Menu',
    tailorSub: 'Bring your own fabric or customize any piece from our rack with transparent boutique pricing.',
    rate1Tag: 'Blouse Stitching',
    rate1Desc: 'Padded or non-padded designer cut with piping, tassels & custom neckline.',
    rate2Tag: 'Suit & Salwar Set',
    rate2Desc: 'Custom kurta with Patiala, churidar, or straight pant + cotton lining & finishing.',
    rate3Tag: 'Anarkali & Gown',
    rate3Desc: 'Flared kalidar stitching with can-can option, gota edging & trial fitting.',
    rate4Tag: 'Saree Fall & Pico',
    rate4Desc: 'Precision hand-stitched fall, neat pico edging & steam press ready to drape.',
    atelierEyebrow: 'WHY KEYS STUDIO',
    atelierTitle: 'Crafted for comfort, priced with honesty.',
    atelierDesc:
      'From everyday Chanderi suits to festive Banarasi sarees and hand-worked zardozi blouses, every outfit is inspected by our master tailors before reaching your wardrobe.',
    step1Title: 'Curated Fabrics',
    step1Desc: 'Breathable Chanderi, pure Katan silk, cotton-silk & velvet.',
    step2Title: 'Made-to-Measure Fit',
    step2Desc: 'Standard sizes S–XL plus complimentary custom measurements.',
    step3Title: 'Fast Studio Dispatch',
    step3Desc: 'Ready pieces ship in 48 hours; custom orders in 5–7 days.',
    appEyebrow: 'BOOK A VISIT OR ORDER',
    appTitle: 'Visit Keys Studio Boutique',
    appDesc: 'Schedule a fitting, reserve your favorite saree or suit, or send your bag inquiry directly to our stylists.',
    hoursLabel: 'Hours:',
    hoursVal: 'Tue – Sun, 11:00 AM – 8:00 PM',
    phoneLabel: 'WhatsApp / Call:',
    emailLabel: 'Email:',
    formName: 'Full Name',
    formPhone: 'Phone / WhatsApp',
    formService: 'Interested In',
    formDate: 'Preferred Date',
    formNotes: 'Order / Size Notes',
    formSubmit: 'Confirm Studio Request',
    footerCopy: '© 2026 Keys Studio Boutique. Crafted with care.',
    bagTitle: 'Your Studio Bag',
    subtotal: 'Total',
    whatsappBtn: 'Order via WhatsApp',
    checkoutBtn: 'Send Studio Inquiry',
    quickView: 'Quick View',
    addBag: 'Add to Bag',
    emptyBag: 'Your bag is empty. Add a suit, salwar set, saree, or blouse to begin.',
    noResults: 'No matching outfits found.',
    toggleBtn: 'हिंदी',
  },
  hi: {
    announcement: 'फ़ेस्टिव एडिट ’26 • सूट, सलवार, साड़ी और ब्लाउज़ ₹1,850 से शुरू • फ़्री कस्टम फ़िटिंग',
    brandName: 'कीज़ स्टूडियो',
    brandSub: 'इंडियन बुटीक और एटेलियर',
    navCollections: 'सभी कलेक्शन',
    navTailoring: 'सिलाई रेट',
    navAtelier: 'हमारी कारीगरी',
    navAppointment: 'विज़िट बुक करें',
    bagLabel: 'बैग',
    heroEyebrow: 'कीज़ स्टूडियो बुटीक • भारतीय परिधान',
    heroTitle: 'खूबसूरत सूट, सलवार, साड़ी और डिज़ाइनर ब्लाउज़।',
    heroDesc:
      'चंदेरी सूट, पंजाबी सलवार सेट, बनारसी सिल्क साड़ी और ज़रदोज़ी ब्लाउज़ — ₹1,850 से ₹5,850 के सही रेट में।',
    heroCtaPrimary: 'कलेक्शन देखें',
    heroCtaSecondary: 'WhatsApp पर ऑर्डर करें',
    badge1: '✓ ₹1,850 – ₹5,850 की रेंज',
    badge2: '✓ रेडी स्टॉक और कस्टम नाप',
    badge3: '✓ पूरे भारत में डिलीवरी',
    colEyebrow: 'बुटीक कलेक्शन',
    colTitle: 'भारतीय परिधान खरीदें',
    sortFeatured: 'फ़ीचर्ड',
    sortLow: 'कम से ज़्यादा कीमत',
    sortHigh: 'ज़्यादा से कम कीमत',
    filterAll: 'सभी',
    filterSuit: 'सूट',
    filterSalwar: 'सलवार सूट',
    filterSaree: 'साड़ी',
    filterBlouse: 'ब्लाउज़',
    tailorEyebrow: 'कस्टम सिलाई और फ़िनिशिंग',
    tailorTitle: 'स्टूडियो सिलाई रेट',
    tailorSub: 'अपना कपड़ा लाएँ या बुटीक के किसी भी पीस को अपने नाप से तैयार करवाएँ।',
    rate1Tag: 'ब्लाउज़ सिलाई',
    rate1Desc: 'पैडेड या बिना पैड डिज़ाइनर कट, पाइपिंग और लटकन के साथ।',
    rate2Tag: 'सूट व सलवार सेट',
    rate2Desc: 'पटियाला, चूड़ीदार या पैंट के साथ कुर्ता, अस्तर और फ़िनिशिंग सहित।',
    rate3Tag: 'अनारकली व गाउन',
    rate3Desc: 'कलीदार सिलाई, गोटा किनारी और ट्रायल फ़िटिंग के साथ।',
    rate4Tag: 'साड़ी फॉल और पिको',
    rate4Desc: 'बारीक हाथ की सिलाई वाला फॉल, पिको और स्टीम प्रेस।',
    atelierEyebrow: 'कीज़ स्टूडियो क्यों चुनें',
    atelierTitle: 'आरामदायक फैब्रिक और सही कीमत।',
    atelierDesc:
      'रोज़मर्रा के चंदेरी सूट से लेकर बनारसी साड़ी और ज़रदोज़ी ब्लाउज़ तक, हर ड्रेस मास्टर कारीगरों द्वारा जाँची जाती है।',
    step1Title: 'बेहतरीन फैब्रिक',
    step1Desc: 'हल्का चंदेरी, शुद्ध कटान सिल्क, कॉटन-सिल्क और वेलवेट।',
    step2Title: 'परफेक्ट नाप की सिलाई',
    step2Desc: 'S से XL साइज़ के साथ फ़्री कस्टम नाप की सुविधा।',
    step3Title: 'तेज़ डिलीवरी',
    step3Desc: 'रेडी ड्रेस 48 घंटे में और कस्टम ऑर्डर 5–7 दिन में तैयार।',
    appEyebrow: 'विज़िट या ऑर्डर बुक करें',
    appTitle: 'कीज़ स्टूडियो बुटीक पधारें',
    appDesc: 'फ़िटिंग अपॉइंटमेंट बुक करें या अपने बैग की लिस्ट सीधे भेजें।',
    hoursLabel: 'समय:',
    hoursVal: 'मंगल – रवि, सुबह 11:00 – रात 8:00',
    phoneLabel: 'WhatsApp / कॉल:',
    emailLabel: 'ईमेल:',
    formName: 'पूरा नाम',
    formPhone: 'फ़ोन / व्हाट्सऐप',
    formService: 'किसमें रुचि है',
    formDate: 'तारीख चुनें',
    formNotes: 'ऑर्डर / नाप नोट्स',
    formSubmit: 'अनुरोध सबमिट करें',
    footerCopy: '© 2026 कीज़ स्टूडियो बुटीक। प्रेम और कारीगरी के साथ।',
    bagTitle: 'आपका स्टूडियो बैग',
    subtotal: 'कुल राशि',
    whatsappBtn: 'WhatsApp से ऑर्डर करें',
    checkoutBtn: 'स्टूडियो इन्क्वायरी भेजें',
    quickView: 'डिटेल देखें',
    addBag: 'बैग में जोड़ें',
    emptyBag: 'आपका बैग खाली है। सूट, सलवार, साड़ी या ब्लाउज़ जोड़ें।',
    noResults: 'कोई मिलता-जुलता परिधान नहीं मिला।',
    toggleBtn: 'EN',
  },
};

let currentLang = 'en';
let currentFilter = 'all';
let wishlistOnly = false;
let searchTerm = '';
let sortMode = 'featured';

const selectedSizeByProduct = new Map();
const wishlist = new Set();
const bag = new Map();

const productGrid = document.getElementById('productGrid');
const bagCountEl = document.getElementById('bagCount');
const wishlistCountEl = document.getElementById('wishlistCount');
const wishlistFilterBtn = document.getElementById('wishlistFilterBtn');
const bagDrawer = document.getElementById('bagDrawer');
const bagItemsEl = document.getElementById('bagItems');
const bagTotalEl = document.getElementById('bagTotal');
const quickViewModal = document.getElementById('quickViewModal');
const modalBody = document.getElementById('modalBody');
const langToggle = document.getElementById('langToggle');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');

const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`;

function getFilteredProducts() {
  let list = PRODUCTS.filter((item) => {
    if (wishlistOnly && !wishlist.has(item.id)) return false;
    if (currentFilter !== 'all' && item.category !== currentFilter) return false;
    if (searchTerm) {
      const haystack = `${item.nameEn} ${item.nameHi} ${item.fabricEn} ${item.badgeEn}`.toLowerCase();
      if (!haystack.includes(searchTerm)) return false;
    }
    return true;
  });

  if (sortMode === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (sortMode === 'high') list = [...list].sort((a, b) => b.price - a.price);
  return list;
}

function renderProducts() {
  const dict = I18N[currentLang];
  const items = getFilteredProducts();

  if (items.length === 0) {
    productGrid.innerHTML = `<p style="color: var(--muted); grid-column: 1 / -1;">${dict.noResults}</p>`;
    return;
  }

  productGrid.innerHTML = items
    .map((item) => {
      const name = currentLang === 'hi' ? item.nameHi : item.nameEn;
      const fabric = currentLang === 'hi' ? item.fabricHi : item.fabricEn;
      const badge = currentLang === 'hi' ? item.badgeHi : item.badgeEn;
      const chosenSize = selectedSizeByProduct.get(item.id) || 'M';
      const isSaved = wishlist.has(item.id);
      const sizes = ['S', 'M', 'L', 'XL', 'Custom'];

      return `
        <article class="product-card">
          <div class="product-media">
            <img src="${item.image}" alt="${name}" loading="lazy" />
            <span class="product-badge">${badge}</span>
            <button class="wish-btn ${isSaved ? 'saved' : ''}" type="button" data-wish="${item.id}" aria-label="Save to wishlist">
              ${isSaved ? '♥' : '♡'}
            </button>
          </div>
          <div class="product-body">
            <h3>${name}</h3>
            <p class="product-fabric">${fabric}</p>
            <div class="price-row">
              <span class="product-price">${formatINR(item.price)}</span>
              <span class="product-mrp">${formatINR(item.mrp)}</span>
            </div>
            <div class="size-pills" aria-label="Choose size">
              ${sizes
                .map(
                  (sz) => `
                  <button
                    type="button"
                    class="size-pill ${chosenSize === sz ? 'selected' : ''}"
                    data-size-for="${item.id}"
                    data-size="${sz}"
                  >${sz}</button>
                `
                )
                .join('')}
            </div>
            <div class="card-actions">
              <button class="btn btn-outline-dark btn-sm" type="button" data-view="${item.id}">
                ${dict.quickView}
              </button>
              <button class="btn btn-dark btn-sm" type="button" data-add="${item.id}">
                ${dict.addBag}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderBag() {
  const dict = I18N[currentLang];
  let totalCount = 0;
  let totalPrice = 0;

  if (bag.size === 0) {
    bagItemsEl.innerHTML = `<p style="color: var(--muted);">${dict.emptyBag}</p>`;
    bagCountEl.textContent = '0';
    bagTotalEl.textContent = '₹0';
    return;
  }

  const rows = [];
  bag.forEach(({ product, size, qty }) => {
    totalCount += qty;
    totalPrice += product.price * qty;
    const name = currentLang === 'hi' ? product.nameHi : product.nameEn;
    rows.push(`
      <div class="bag-item">
        <img src="${product.image}" alt="${name}" class="bag-thumb" />
        <div class="bag-info">
          <h4>${name}</h4>
          <span>Size: ${size} • ${formatINR(product.price)}</span>
        </div>
        <div class="bag-qty">
          <button class="qty-btn" type="button" data-dec="${product.id}:${size}">-</button>
          <strong>${qty}</strong>
          <button class="qty-btn" type="button" data-inc="${product.id}:${size}">+</button>
        </div>
      </div>
    `);
  });

  bagItemsEl.innerHTML = rows.join('');
  bagCountEl.textContent = String(totalCount);
  bagTotalEl.textContent = formatINR(totalPrice);
}

function addToBag(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const chosenSize = size || selectedSizeByProduct.get(productId) || 'M';
  const key = `${productId}:${chosenSize}`;
  const existing = bag.get(key);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.set(key, { product, size: chosenSize, qty: 1 });
  }
  renderBag();
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const name = currentLang === 'hi' ? product.nameHi : product.nameEn;
  const fabric = currentLang === 'hi' ? product.fabricHi : product.fabricEn;
  const addLabel = I18N[currentLang].addBag;
  const currentSize = selectedSizeByProduct.get(productId) || 'M';

  modalBody.innerHTML = `
    <img src="${product.image}" alt="${name}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 10px; margin-bottom: 14px;" />
    <h3 id="modalTitle">${name}</h3>
    <p class="product-fabric" style="margin-bottom: 8px;">${fabric}</p>
    <div class="price-row" style="margin-bottom: 14px;">
      <span class="product-price">${formatINR(product.price)}</span>
      <span class="product-mrp">${formatINR(product.mrp)}</span>
    </div>
    <label style="margin-bottom: 14px;">
      <span>${currentLang === 'hi' ? 'साइज़ चुनें' : 'Select Size'}</span>
      <select id="modalSizeSelect">
        ${['S', 'M', 'L', 'XL', 'Custom']
          .map((sz) => `<option value="${sz}" ${sz === currentSize ? 'selected' : ''}>${sz}</option>`)
          .join('')}
      </select>
    </label>
    <button class="btn btn-dark full-width" id="modalAddBtn" type="button">${addLabel}</button>
  `;

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    const size = document.getElementById('modalSizeSelect').value;
    selectedSizeByProduct.set(product.id, size);
    addToBag(product.id, size);
    quickViewModal.hidden = true;
    bagDrawer.classList.add('open');
    bagDrawer.setAttribute('aria-hidden', 'false');
    renderProducts();
  });

  quickViewModal.hidden = false;
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  langToggle.textContent = dict.toggleBtn;
  renderProducts();
  renderBag();
}

// Event Listeners
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener('input', (e) => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderProducts();
});

sortSelect.addEventListener('change', (e) => {
  sortMode = e.target.value;
  renderProducts();
});

wishlistFilterBtn.addEventListener('click', () => {
  wishlistOnly = !wishlistOnly;
  wishlistFilterBtn.classList.toggle('active', wishlistOnly);
  renderProducts();
});

productGrid.addEventListener('click', (e) => {
  const sizeBtn = e.target.closest('[data-size-for]');
  if (sizeBtn) {
    selectedSizeByProduct.set(sizeBtn.dataset.sizeFor, sizeBtn.dataset.size);
    renderProducts();
    return;
  }

  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) {
    const id = wishBtn.dataset.wish;
    if (wishlist.has(id)) wishlist.delete(id);
    else wishlist.add(id);
    wishlistCountEl.textContent = String(wishlist.size);
    renderProducts();
    return;
  }

  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    addToBag(addBtn.dataset.add);
    bagDrawer.classList.add('open');
    bagDrawer.setAttribute('aria-hidden', 'false');
    return;
  }

  const viewBtn = e.target.closest('[data-view]');
  if (viewBtn) {
    openQuickView(viewBtn.dataset.view);
  }
});

bagItemsEl.addEventListener('click', (e) => {
  const incKey = e.target.getAttribute('data-inc');
  const decKey = e.target.getAttribute('data-dec');
  if (incKey && bag.has(incKey)) {
    bag.get(incKey).qty += 1;
    renderBag();
  } else if (decKey && bag.has(decKey)) {
    const entry = bag.get(decKey);
    entry.qty -= 1;
    if (entry.qty <= 0) bag.delete(decKey);
    renderBag();
  }
});

document.getElementById('openBagBtn').addEventListener('click', () => {
  bagDrawer.classList.add('open');
  bagDrawer.setAttribute('aria-hidden', 'false');
});

document.getElementById('closeBagBtn').addEventListener('click', () => {
  bagDrawer.classList.remove('open');
  bagDrawer.setAttribute('aria-hidden', 'true');
});

document.getElementById('closeModalBtn').addEventListener('click', () => {
  quickViewModal.hidden = true;
});

quickViewModal.addEventListener('click', (e) => {
  if (e.target === quickViewModal) quickViewModal.hidden = true;
});

document.getElementById('whatsappOrderBtn').addEventListener('click', () => {
  if (bag.size === 0) return;
  let total = 0;
  const lines = Array.from(bag.values()).map(({ product, size, qty }) => {
    total += product.price * qty;
    return `• ${product.nameEn} (Size: ${size}) x${qty} = ${formatINR(product.price * qty)}`;
  });
  const text = `Hello Keys Studio Boutique! I would like to order:\n${lines.join('\n')}\nTotal: ${formatINR(total)}`;
  window.open(`https://wa.me/919800000000?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (bag.size === 0) return;
  bagDrawer.classList.remove('open');
  bagDrawer.setAttribute('aria-hidden', 'true');
  document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
  const notesField = document.querySelector('#appointmentForm textarea[name="notes"]');
  const summary = Array.from(bag.values())
    .map(({ product, size, qty }) => `${product.nameEn} (${size}) x${qty}`)
    .join(', ');
  notesField.value = `Bag Inquiry: ${summary}`;
});

document.getElementById('appointmentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const feedback = document.getElementById('formFeedback');
  const name = e.target.elements.name.value.trim();
  feedback.textContent =
    currentLang === 'hi'
      ? `धन्यवाद ${name}! आपका अनुरोध दर्ज हो गया है — हमारी टीम जल्द संपर्क करेगी।`
      : `Thank you, ${name}! Your studio request is confirmed — our stylists will contact you shortly.`;
  e.target.reset();
});

document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'hi' : 'en');
});

applyLanguage('en');
