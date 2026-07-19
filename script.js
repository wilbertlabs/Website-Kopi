/**
 * Kopi Senja — Interactive Client Logic (Vanilla JS)
 * Handles: Cart management, product rendering, filtering, search, newsletter, and user modals.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbarScroll();
    initProductsAndFilters();
    initCart();
    initNewsletterForm();
    initAccountModal();
    initSmoothScroll();
    initScrollSpy();
    initOriginMapModal();
});

// ==========================================================================
// 1. DATA PRODUK (Database Kopi Senja)
// ==========================================================================

const productsData = [
    {
        id: 'gayo-gold',
        name: 'Gayo Gold Reserve',
        origin: 'Sumatera Gayo',
        price: 125000,
        rating: 4.5,
        tag: 'Handmade',
        category: 'medium',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVDzkd1hxBLAUjPBxXs_Ku-m8k6JiQAY3zAgflKVMURLxcy_plBqdNgh2-JSYXLiBxnCyutPjzIAY1VBi3QnCHTE3WhiQfFcPjjOZ50XMp8PePAxGRWBsmQw464QlDd9EjhFJzsDMdy3AGJk6jGJ9uXGczNzqINZ1OnLlLRIc1msdJjwugshNvBgoPZ3WmeNIn0WskezNUkJJyj0Q-OCkGEAiz6Y4vBmoSoorcm5npAk4M78bI1Eyi'
    },
    {
        id: 'toraja-heritage',
        name: 'Toraja Heritage',
        origin: 'Sulawesi',
        price: 140000,
        rating: 5.0,
        tag: '',
        category: 'dark',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5ZF_GHyNhhE5p6eSU37JVQotZLh_oP9IvJKlmTylqcGgyLHsCwSh__WrXdN5lz74X0JR7d8rV5sMKKEmBWGdmsd8RX3gauGRVSeKW1IlOnbB53So8JBn5j_dB2KOyVflnMpxVrUZ4-FI6WzqO9g7pKDiYrxZr5OMcKCV0nVmWXzFiuPTYxV3g7tgdBdl-RY2wEqgnxSF-t4ozsf6ZEZqgeIKirI3Slq1d3UDeKCHv3gWPv2BwtpLd'
    },
    {
        id: 'bali-citrus',
        name: 'Bali Citrus Blast',
        origin: 'Bali Kintamani',
        price: 118000,
        rating: 4.0,
        tag: 'Terbatas',
        category: 'light',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCG9_lZbGJYMH88IE_bVLoRZBXhR3kKJW7myY3QfsGbZW6ugYRni1gwJDpQBawZyXYIBn6mcOMsMIHijXQEeqGHZDQ-OycTNw7ReJMcvChY_a8ynEgLh4-Z11MdcWU4_d7QbksEWIqGBd84fBB7D-lvfx9PRInXzF_VEIFNXUeh-sX28VtJuHALctFT-8RPeCYsbhBrayDDB0fI0m6RWtz3R2N7t__PrAvhrusjlnYNeht2aDtckjU'
    },
    {
        id: 'senja-cold-drip',
        name: 'Senja Cold Drip',
        origin: 'Preanger Jawa',
        price: 95000,
        rating: 4.8,
        tag: 'Populer',
        category: 'cold-brew',
        image: 'cold_brew.jpg'
    }
];

// Origin Cards Data (rendered dynamically in "Akar Rasa Nusantara" & Peta Origin)
const originsData = [
    {
        id: 'gayo',
        name: 'Gayo Klasik',
        location: 'Gayo Mountain, Aceh',
        description: 'Body yang megah dengan aroma rempah hutan tropis yang pekat.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYckNEi1IZz6g7oqz5aR0jIozSG596AXGp6kzShDI314ywezMX9vsjrT239vI1SDNdwHis12pFQ2prebb4J1WnhDdwxnGMalMWwJHAYo6hzj8xMEwRglFTOkib0Yqn6KDWeklxglUFhYc9ud5aoOyeDAsu7kNNYeTukY1TJt12CMKE3wKULpihufVfkiGTecEB4zuyhxLZ5jVKiLICbBlqs-1Wc9BSQ76yWw6f74kcg9lxmbfFOYc2',
        coordX: '15%',
        coordY: '52%',
        originFilter: 'Sumatera Gayo',
        notes: 'Rempah, Wood, Cocoa'
    },
    {
        id: 'preanger',
        name: 'Preanger Java',
        location: 'Gunung Manglayang, Jawa Barat',
        description: 'Karakter lembut nan manis dengan sentuhan karamel manis dan aroma floral yang menenangkan.',
        image: 'cold_brew.jpg',
        coordX: '30%',
        coordY: '76%',
        originFilter: 'Preanger Jawa',
        notes: 'Caramel, Floral, Vanilla'
    },
    {
        id: 'toraja',
        name: 'Toraja Heritage',
        location: 'Kalosi, Sulawesi',
        description: 'Kehalusan rasa earthy yang berpadu dengan manis kacang panggang.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9g7Yrc7i-n1LRT1-lAa5ihlVIGVWzYlzc_hmqVwaTICdwJOHAEbV2D-4abxdVnJxF4Z3GJf5LTmNd6YQ_g0xV4gTvOwVJAX_zMl6vizHg-nUOH1CVBbJRocAE5pqaThMgRlu5Z-RI0mkFE-CF4a3KCRl8WiVKKYbVOYGNCL2vnX_7xT1g4wp69taO17rrKtOtqVXkMRi3KbYOntQA_IKi1VviJLSoboNjNn67IjOKOrbY-gBj6Fat',
        coordX: '53%',
        coordY: '60%',
        originFilter: 'Sulawesi',
        notes: 'Earthy, Roasted Nut, Herbal'
    },
    {
        id: 'kintamani',
        name: 'Kintamani Sun',
        location: 'Bangli, Bali',
        description: 'Kilauan rasa jeruk segar yang diproses dengan metode natural.',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrMz4Nsp3kA5Jr-lRllcd_tcWssuwhpAKRwVH8iwW0_9QXCTrutR2U4UCO0RyizA8IvNVW-S2AQ_QC5ZjRtGzUHf5L1ALl8muiZmP52yWtBu2XHRTdLc1l3LlKJMp9oDVwJPdWUTc7uihxF2b9R-wAmW2C2ditwrZLcikt5_RMAyqGPgobJ1YUR5pW9TowsZJi3QiOYX_IHOp84xYWHVunw2qPboJ_RdzPvAhWK2f-CXJ79VGhK56O',
        coordX: '47%',
        coordY: '79%',
        originFilter: 'Bali Kintamani',
        notes: 'Citrus, Brown Sugar, Fresh'
    }
];

// Helper: Rupiah currency formatter
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(number);
};

// Helper: Generate rating star icons HTML
const getRatingStarsHTML = (rating) => {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += `<span class="material-symbols-outlined text-sm text-secondary-container" style="font-variation-settings: 'FILL' 1;">star</span>`;
        } else if (i === fullStars && hasHalf) {
            starsHTML += `<span class="material-symbols-outlined text-sm text-secondary-container" style="font-variation-settings: 'FILL' 1;">star_half</span>`;
        } else {
            starsHTML += `<span class="material-symbols-outlined text-sm text-secondary-container" style="font-variation-settings: 'FILL' 0;">star</span>`;
        }
    }
    return starsHTML;
};

// ==========================================================================
// 2. NAVBAR SCROLL INTERACTIVE EFFECT
// ==========================================================================

const initNavbarScroll = () => {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
            navbar.style.paddingTop = '8px';
            navbar.style.paddingBottom = '8px';
        } else {
            navbar.classList.remove('shadow-lg');
            navbar.style.paddingTop = '16px';
            navbar.style.paddingBottom = '16px';
        }
    });
};

// ==========================================================================
// 3. PRODUCTS RENDERING & CATEGORY FILTERS
// ==========================================================================

let activeCategoryFilter = null;
let activeOriginFilter = null;

const initProductsAndFilters = () => {
    // 1. Render Origin Cards
    const originContainer = document.getElementById('origin-cards-container');
    if (originContainer) {
        originContainer.innerHTML = originsData.map(origin => `
            <div class="col-lg-3 col-md-6 mb-4">
                <div class="origin-card rough-border h-100">
                    <img src="${origin.image}" alt="${origin.name}" loading="lazy">
                    <div class="origin-card-overlay"></div>
                    <div class="origin-card-content">
                        <div class="d-flex align-items-center gap-2 mb-2 text-secondary-fixed-dim">
                            <span class="material-symbols-outlined">location_on</span>
                            <span class="font-label-md text-uppercase tracking-wider italic">${origin.location}</span>
                        </div>
                        <h3 class="font-headline-md mb-2 italic">${origin.name}</h3>
                        <p class="font-body-md opacity-90 mb-0">${origin.description}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // 2. Render Product best sellers
    renderProducts();

    // 3. Event Listener for Roast Categories
    const roastCards = document.querySelectorAll('.roast-card');
    roastCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            
            // Toggle active state
            if (card.classList.contains('active')) {
                card.classList.remove('active');
                activeCategoryFilter = null;
            } else {
                roastCards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                activeCategoryFilter = category;
            }
            
            // Clear origin filter when roast category is clicked
            activeOriginFilter = null;
            
            // Re-render
            renderProducts();
            
            // Smooth scroll to product list section
            const targetSection = document.getElementById('pilihan-rasa-section');
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
};

// Dynamic product renderer
const renderProducts = () => {
    const productsContainer = document.getElementById('products-grid-container');
    if (!productsContainer) return;
    
    // Filter logic
    let filteredProducts = productsData;
    
    if (activeCategoryFilter) {
        filteredProducts = filteredProducts.filter(p => p.category === activeCategoryFilter);
    }
    
    if (activeOriginFilter) {
        filteredProducts = filteredProducts.filter(p => 
            p.origin.toLowerCase().includes(activeOriginFilter.toLowerCase()) || 
            activeOriginFilter.toLowerCase().includes(p.origin.toLowerCase())
        );
    }
    
    // Header indicator for active origin filter
    let filterBannerHTML = '';
    if (activeOriginFilter) {
        filterBannerHTML = `
            <div class="col-12 mb-3">
                <div class="d-flex align-items-center justify-content-between p-3 bg-surface-low border border-outline-variant-custom rough-border">
                    <span class="font-body-md text-primary-custom italic fw-bold d-flex align-items-center gap-2">
                        <span class="material-symbols-outlined text-secondary-custom">filter_alt</span> Menampilkan produk dari origin: <span class="text-secondary-custom">${activeOriginFilter}</span>
                    </span>
                    <button class="btn btn-sm btn-custom-outline-white text-dark py-1 px-3" onclick="clearOriginFilter()">
                        Tampilkan Semua
                    </button>
                </div>
            </div>
        `;
    }
    
    // Check if empty
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = filterBannerHTML + `
            <div class="col-12 text-center py-5">
                <span class="material-symbols-outlined text-secondary fs-1 mb-3">coffee_maker</span>
                <p class="font-headline-md italic text-primary mb-2">Rasa tidak ditemukan</p>
                <p class="font-body-md text-on-surface-variant italic mb-0">Coba kata kunci atau kategori roasting lainnya.</p>
            </div>
        `;
        return;
    }
    
    // Render
    productsContainer.innerHTML = filterBannerHTML + filteredProducts.map(product => {
        const badgeHTML = product.tag 
            ? `<div class="badge-tag bg-secondary text-on-secondary font-label-md">${product.tag}</div>` 
            : '';
            
        return `
            <div class="col-lg-3 col-md-6 mb-4">
                <div class="product-card rough-border h-100" data-product-id="${product.id}">
                    <div class="product-img-container">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        ${badgeHTML}
                    </div>
                    <div class="flex-grow-1 d-flex flex-column align-items-center text-center">
                        <span class="font-caption text-secondary text-uppercase tracking-widest font-weight-bold">${product.origin}</span>
                        <h3 class="font-headline-md text-primary mt-2 mb-1 italic">${product.name}</h3>
                        <div class="d-flex align-items-center gap-1 my-2">
                            ${getRatingStarsHTML(product.rating)}
                        </div>
                        <p class="font-headline-md text-primary mb-4">${formatRupiah(product.price)}</p>
                        <button class="w-100 py-3 btn-custom-primary rough-border add-to-cart-btn d-flex align-items-center justify-content-center gap-2 uppercase tracking-widest text-sm" aria-label="Tambah ${product.name} ke keranjang">
                            <span class="material-symbols-outlined text-xl">shopping_basket</span> 
                            <span class="btn-text">Tambah Pesanan</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
};

// Helper: Clear origin filter
window.clearOriginFilter = () => {
    activeOriginFilter = null;
    renderProducts();
};

// ==========================================================================
// 4. KERANJANG BELANJA (CART SYSTEM)
// ==========================================================================

let cart = [];

const initCart = () => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('kopi_senja_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }
    
    updateCartBadge();
    renderCartItems();

    // Event delegation for "Tambah Pesanan" buttons (works on dynamically rendered elements)
    const productsContainer = document.getElementById('products-grid-container');
    if (productsContainer) {
        productsContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.add-to-cart-btn');
            if (!btn) return;
            
            const productCard = btn.closest('.product-card');
            const productId = productCard.dataset.productId;
            
            const product = productsData.find(p => p.id === productId);
            if (product) {
                addToCart(product);
                triggerBtnFeedback(btn);
            }
        });
    }

    // Offcanvas controls (quantity adjustment and item removal)
    const cartOffcanvas = document.getElementById('cartOffcanvas');
    if (cartOffcanvas) {
        cartOffcanvas.addEventListener('click', (e) => {
            const btnMinus = e.target.closest('.cart-qty-minus');
            const btnPlus = e.target.closest('.cart-qty-plus');
            const btnRemove = e.target.closest('.cart-remove-item');
            
            if (btnMinus) {
                const id = btnMinus.dataset.id;
                changeQuantity(id, -1);
            } else if (btnPlus) {
                const id = btnPlus.dataset.id;
                changeQuantity(id, 1);
            } else if (btnRemove) {
                const id = btnRemove.dataset.id;
                removeFromCart(id);
            }
        });
    }

    // Toast Notification Helper
    const showPaymentToast = (isSuccess, message) => {
        const toastEl = document.getElementById('paymentToast');
        const toastIcon = document.getElementById('toast-icon');
        const toastMessage = document.getElementById('toast-message');
        
        if (!toastEl || !toastIcon || !toastMessage) return;
        
        toastMessage.textContent = message;
        if (isSuccess) {
            toastIcon.textContent = 'check_circle';
            toastEl.classList.remove('toast-error-custom');
            toastEl.classList.add('toast-success-custom');
        } else {
            toastIcon.textContent = 'error';
            toastEl.classList.remove('toast-success-custom');
            toastEl.classList.add('toast-error-custom');
        }
        
        const bsToast = bootstrap.Toast.getOrCreateInstance(toastEl);
        bsToast.show();
    };

    // Form Pembayaran Submission & Validation Handling
    const paymentForm = document.getElementById('payment-form');
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('pay-name');
            const phoneInput = document.getElementById('pay-phone');
            const addressInput = document.getElementById('pay-address');
            const methodSelect = document.getElementById('pay-method');
            
            const name = nameInput.value.trim();
            const phone = phoneInput.value.trim();
            const address = addressInput.value.trim();
            const methodVal = methodSelect.value;
            
            // 1. Validasi Nama Lengkap
            if (name === '') {
                showPaymentToast(false, 'Pembayaran Gagal: Nama lengkap penerima tidak boleh kosong.');
                nameInput.focus();
                return;
            }
            if (name.length < 3) {
                showPaymentToast(false, 'Pembayaran Gagal: Nama penerima minimal harus terdiri dari 3 karakter.');
                nameInput.focus();
                return;
            }
            
            // 2. Validasi Nomor Telepon
            if (phone === '') {
                showPaymentToast(false, 'Pembayaran Gagal: Nomor telepon tidak boleh kosong.');
                phoneInput.focus();
                return;
            }
            const cleanPhone = phone.replace(/[\s\-\+]/g, '');
            if (!/^\d{10,15}$/.test(cleanPhone)) {
                showPaymentToast(false, 'Pembayaran Gagal: Nomor telepon harus berupa angka antara 10 hingga 15 digit.');
                phoneInput.focus();
                return;
            }
            
            // 3. Validasi Alamat
            if (address === '') {
                showPaymentToast(false, 'Pembayaran Gagal: Alamat pengiriman tidak boleh kosong.');
                addressInput.focus();
                return;
            }
            if (address.length < 10) {
                showPaymentToast(false, 'Pembayaran Gagal: Alamat pengiriman minimal harus terdiri dari 10 karakter.');
                addressInput.focus();
                return;
            }
            
            // 4. Validasi Metode Pembayaran
            if (methodVal === '') {
                showPaymentToast(false, 'Pembayaran Gagal: Silakan pilih salah satu metode pembayaran.');
                methodSelect.focus();
                return;
            }
            
            // Tampilkan Notifikasi Toast Berhasil
            showPaymentToast(true, `Pembayaran Berhasil! Terima kasih ${name}, pesanan Anda sedang disiapkan roaster kami.`);
            
            // Kosongkan keranjang belanja & sinkronkan
            cart = [];
            saveCart();
            updateCartBadge();
            renderCartItems();
            
            // Tutup modal pembayaran
            const paymentModalEl = document.getElementById('paymentModal');
            const paymentModal = bootstrap.Modal.getInstance(paymentModalEl) || new bootstrap.Modal(paymentModalEl);
            if (paymentModal) {
                paymentModal.hide();
            }
            
            // Reset form input
            paymentForm.reset();
        });
    }
};

// Add to cart
const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartBadge();
    renderCartItems();
};

// Change quantity (+/-)
const changeQuantity = (productId, delta) => {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += delta;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartBadge();
        renderCartItems();
    }
};

// Remove from cart
const removeFromCart = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
    renderCartItems();
};

// Save cart to localStorage
const saveCart = () => {
    localStorage.setItem('kopi_senja_cart', JSON.stringify(cart));
};

// Update cart counter badge in header
const updateCartBadge = () => {
    const badgeContainers = document.querySelectorAll('.cart-badge-container');
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    badgeContainers.forEach(container => {
        // Remove existing badge
        const oldBadge = container.querySelector('.cart-badge');
        if (oldBadge) oldBadge.remove();
        
        if (totalQty > 0) {
            const badge = document.createElement('span');
            badge.className = 'cart-badge rounded-circle animate__animated animate__bounceIn';
            badge.textContent = totalQty;
            container.appendChild(badge);
        }
    });
};

// Render cart items inside the offcanvas
const renderCartItems = () => {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartSubtotalEl = document.getElementById('cart-subtotal-val');
    const cartActionContainer = document.getElementById('cart-action-container');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-5">
                <span class="material-symbols-outlined fs-1 text-outline mb-3">shopping_cart_off</span>
                <p class="font-headline-md italic text-primary">Keranjang Kosong</p>
                <p class="font-body-md text-on-surface-variant italic mb-0">Temukan rasa kopi Nusantara pilihan Anda dan tambahkan ke pesanan.</p>
            </div>
        `;
        if (cartSubtotalEl) cartSubtotalEl.textContent = formatRupiah(0);
        if (cartActionContainer) cartActionContainer.classList.add('d-none');
        return;
    }
    
    // Show Action Checkout if cart has items
    if (cartActionContainer) cartActionContainer.classList.remove('d-none');
    
    // Render list
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="d-flex align-items-center justify-content-between mb-4 border-bottom border-outline-variant-custom pb-3">
            <div class="d-flex align-items-center gap-3">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div>
                    <h5 class="font-headline-md fs-6 mb-1 italic text-primary">${item.name}</h5>
                    <p class="font-body-md text-secondary-custom mb-0 font-weight-bold">${formatRupiah(item.price)}</p>
                </div>
            </div>
            <div class="d-flex align-items-center gap-3">
                <!-- Quantity adjusters -->
                <div class="d-flex align-items-center border border-outline-custom rounded-pill overflow-hidden bg-surface-container">
                    <button class="btn btn-sm py-1 px-2 border-0 cart-qty-minus" data-id="${item.id}" aria-label="Kurangi jumlah ${item.name}">
                        <span class="material-symbols-outlined text-sm font-weight-bold">remove</span>
                    </button>
                    <span class="font-body-md font-weight-bold px-2">${item.quantity}</span>
                    <button class="btn btn-sm py-1 px-2 border-0 cart-qty-plus" data-id="${item.id}" aria-label="Tambah jumlah ${item.name}">
                        <span class="material-symbols-outlined text-sm font-weight-bold">add</span>
                    </button>
                </div>
                <!-- Trash item button -->
                <button class="btn btn-link text-danger p-1 cart-remove-item" data-id="${item.id}" aria-label="Hapus ${item.name} dari keranjang">
                    <span class="material-symbols-outlined fs-5">delete</span>
                </button>
            </div>
        </div>
    `).join('');
    
    // Calculate total price
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartSubtotalEl) {
        cartSubtotalEl.textContent = formatRupiah(subtotal);
    }
    const paymentTotalEl = document.getElementById('payment-total-val');
    if (paymentTotalEl) {
        paymentTotalEl.textContent = formatRupiah(subtotal);
    }
};

// Visual feedback on adding item to cart
const triggerBtnFeedback = (btn) => {
    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('.material-symbols-outlined');
    if (!btnText || !btnIcon) return;
    
    // Backup content
    const originalText = btnText.textContent;
    const originalIcon = btnIcon.textContent;
    
    // Apply positive visual feedback styling
    btnText.textContent = 'Disiapkan!';
    btnIcon.textContent = 'check_circle';
    btn.classList.remove('btn-custom-primary');
    btn.classList.add('bg-secondary-custom', 'text-on-secondary');
    
    setTimeout(() => {
        // Restore original state
        btnText.textContent = originalText;
        btnIcon.textContent = originalIcon;
        btn.classList.add('btn-custom-primary');
        btn.classList.remove('bg-secondary-custom', 'text-on-secondary');
    }, 1500);
};

// ==========================================================================
// 5. NEWSLETTER FORM (SUBMISSION & VALIDATION)
// ==========================================================================

const initNewsletterForm = () => {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    
    const emailInput = form.querySelector('input[type="email"]');
    
    // Create feedback element below input dynamically
    const feedbackEl = document.createElement('div');
    feedbackEl.className = 'form-feedback font-caption italic mt-2 text-start';
    form.appendChild(feedbackEl);
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        feedbackEl.className = 'form-feedback font-caption italic mt-2 text-start';
        
        // 1. Validation
        if (email === '') {
            feedbackEl.textContent = 'Alamat email tidak boleh kosong.';
            feedbackEl.classList.add('text-danger');
            emailInput.focus();
            return;
        }
        
        // Basic Email Regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            feedbackEl.textContent = 'Silakan masukkan format alamat email yang valid.';
            feedbackEl.classList.add('text-danger');
            emailInput.focus();
            return;
        }
        
        // 2. Mock submission success
        feedbackEl.textContent = 'Terima kasih telah bergabung! Kabar panen akan segera dikirim.';
        feedbackEl.classList.add('text-success');
        
        // Reset form input
        form.reset();
        
        // Clear message after 5 seconds
        setTimeout(() => {
            feedbackEl.textContent = '';
        }, 5000);
    });
};

// ==========================================================================
// 6. DUMMY LOGIN & REGISTER MODAL STATE TOGGLER
// ==========================================================================

const initAccountModal = () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('#login-email').value;
            alert(`Selamat Datang Kembali! Sukses masuk dengan email: ${email}`);
            
            // Close modal using bootstrap API
            const accountModal = bootstrap.Modal.getInstance(document.getElementById('accountModal'));
            if (accountModal) accountModal.hide();
            loginForm.reset();
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = registerForm.querySelector('#register-name').value;
            alert(`Registrasi Berhasil! Selamat bergabung di Kopi Senja, ${name}!`);
            
            // Close modal using bootstrap API
            const accountModal = bootstrap.Modal.getInstance(document.getElementById('accountModal'));
            if (accountModal) accountModal.hide();
            registerForm.reset();
        });
    }
};

// ==========================================================================
// 7. SMOOTH SCROLL ACCESSIBILITY LOGIC
// ==========================================================================

const initSmoothScroll = () => {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Tutup menu hamburger jika terbuka di mobile
                const navbarCollapse = document.getElementById('navbarContent');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
                    bsCollapse.hide();
                }
                
                // Hitung posisi scroll dengan mengurangkan tinggi navbar secara dinamis
                const navbar = document.querySelector('.navbar-custom');
                const navbarHeight = navbar ? navbar.offsetHeight : 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight + 2;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Accessible focus management
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus({ preventScroll: true });
            }
        });
    });
};

// ==========================================================================
// 8. ACTIVE NAVBAR (SCROLLSPY EFFECT)
// ==========================================================================

const initScrollSpy = () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link-custom');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    const handleScroll = () => {
        let activeId = '';
        // Tambahkan offset tinggi navbar untuk kenyamanan penentuan posisi
        const scrollPosition = window.scrollY + 120;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                activeId = section.getAttribute('id');
            }
        });
        
        if (activeId) {
            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === `#${activeId}`) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Jalankan sekali saat inisialisasi awal
};

// ==========================================================================
// 9. PETA ORIGIN INTERAKTIF MODAL LOGIC
// ==========================================================================

const initOriginMapModal = () => {
    const mapCanvasContainer = document.getElementById('map-canvas-container');
    const sidebarContainer = document.getElementById('origin-sidebar-container');
    const detailContainer = document.getElementById('origin-detail-container');

    if (!mapCanvasContainer || !sidebarContainer || !detailContainer) return;

    let selectedOriginId = originsData[0]?.id || 'gayo';

    // 1. Render Map Image & Markers inside map-image-wrapper
    const renderMapContainer = () => {
        mapCanvasContainer.innerHTML = `
            <div class="map-image-wrapper position-relative w-100">
                <img src="petaindonesia.png" alt="Peta Kepulauan Indonesia" class="indonesia-map-img w-100 h-auto d-block">
                ${originsData.map(origin => `
                    <div class="origin-marker-wrapper ${origin.id === selectedOriginId ? 'active' : ''}" 
                         style="left: ${origin.coordX}; top: ${origin.coordY};" 
                         data-id="${origin.id}"
                         tabindex="0"
                         role="button"
                         aria-label="Pin ${origin.name}">
                        <div class="marker-pulse-ring"></div>
                        <div class="marker-pin-btn">
                            <span class="material-symbols-outlined">coffee</span>
                        </div>
                        <div class="marker-tooltip">${origin.name}</div>
                    </div>
                `).join('')}
            </div>
        `;
    };

    renderMapContainer();

    // 3. Render Sidebar List HTML
    const renderSidebar = () => {
        sidebarContainer.innerHTML = originsData.map(origin => `
            <div class="origin-sidebar-item ${origin.id === selectedOriginId ? 'active' : ''}" data-id="${origin.id}">
                <div class="d-flex align-items-center justify-content-between mb-1">
                    <span class="font-headline-md fs-6 sidebar-item-title text-primary-custom italic">${origin.name}</span>
                    <span class="material-symbols-outlined fs-5 text-secondary-custom">chevron_right</span>
                </div>
                <div class="d-flex align-items-center gap-1 sidebar-item-location text-muted font-caption italic">
                    <span class="material-symbols-outlined text-xs">location_on</span> ${origin.location}
                </div>
            </div>
        `).join('');
    };

    // 4. Render Detail Panel HTML
    const renderDetail = (origin) => {
        if (!origin) return;
        
        detailContainer.style.opacity = '0';
        setTimeout(() => {
            detailContainer.innerHTML = `
                <div>
                    <img src="${origin.image}" alt="${origin.name}" class="origin-detail-img mb-3">
                    <div class="d-flex align-items-center gap-2 mb-2 text-secondary-custom">
                        <span class="material-symbols-outlined text-sm">location_on</span>
                        <span class="font-label-md text-uppercase tracking-wider italic">${origin.location}</span>
                    </div>
                    <h3 class="font-headline-md text-primary-custom italic mb-2">${origin.name}</h3>
                    
                    <div class="d-flex flex-wrap gap-1 mb-3">
                        ${origin.notes.split(', ').map(note => `<span class="badge bg-secondary-custom text-on-secondary font-caption italic me-1">${note}</span>`).join('')}
                    </div>

                    <p class="font-body-md text-on-surface-variant-custom italic leading-relaxed mb-4">${origin.description}</p>
                </div>
                <div>
                    <button type="button" class="btn btn-custom-primary rough-border w-100 py-3 d-flex align-items-center justify-content-center gap-2 text-uppercase tracking-wider font-label-md btn-view-origin-products" data-origin-filter="${origin.originFilter}">
                        <span class="material-symbols-outlined">coffee_maker</span> Lihat Produk dari Daerah Ini
                    </button>
                </div>
            `;
            detailContainer.style.opacity = '1';
        }, 150);
    };

    // Helper: Select Origin and update states
    const selectOrigin = (id) => {
        selectedOriginId = id;
        const origin = originsData.find(o => o.id === id);
        if (!origin) return;

        // Update markers
        const markers = mapCanvasContainer.querySelectorAll('.origin-marker-wrapper');
        markers.forEach(m => {
            if (m.dataset.id === id) {
                m.classList.add('active');
            } else {
                m.classList.remove('active');
            }
        });

        // Update sidebar
        renderSidebar();

        // Update detail panel
        renderDetail(origin);
    };

    // Event Delegation: Marker click
    mapCanvasContainer.addEventListener('click', (e) => {
        const marker = e.target.closest('.origin-marker-wrapper');
        if (marker) {
            selectOrigin(marker.dataset.id);
        }
    });

    // Event Delegation: Sidebar item click
    sidebarContainer.addEventListener('click', (e) => {
        const item = e.target.closest('.origin-sidebar-item');
        if (item) {
            selectOrigin(item.dataset.id);
        }
    });

    // Event Delegation: "Lihat Produk dari Daerah Ini" button click
    detailContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-view-origin-products');
        if (!btn) return;

        const originFilter = btn.dataset.originFilter;
        
        // 1. Close Modal
        const modalEl = document.getElementById('originMapModal');
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) {
            modalInstance.hide();
        }

        // 2. Set active origin filter and clear roast category filters
        activeOriginFilter = originFilter;
        activeCategoryFilter = null;

        const roastCards = document.querySelectorAll('.roast-card');
        roastCards.forEach(c => c.classList.remove('active'));

        // 3. Render products and scroll
        renderProducts();

        const targetSection = document.getElementById('pilihan-rasa-section');
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Initial render call
    renderSidebar();
    renderDetail(originsData.find(o => o.id === selectedOriginId));
};
