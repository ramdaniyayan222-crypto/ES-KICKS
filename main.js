// ===== main.js =====
(function() {
  // ---------- DATA PRODUK ----------
  const products = [
    { id: 1, name: 'Air Max 90', brand: 'Nike', price: 850000, condition: 'Bekas 9/10', img: 'img/1.jpg' },
    { id: 2, name: 'Superstar', brand: 'Adidas', price: 620000, condition: 'Bekas 8/10', img: 'img/2.jpg' },
    { id: 3, name: 'Old Skool', brand: 'Vans', price: 530000, condition: 'Bekas 9/10', img: 'img/3.jpg' },
    { id: 4, name: '550', brand: 'New Balance', price: 1100000, condition: 'Bekas 7/10', img: 'img/4.jpg' },
    { id: 5, name: 'Chuck 70', brand: 'Converse', price: 470000, condition: 'Bekas 8/10', img: 'img/5.jpg' },
    { id: 6, name: 'Forum Low', brand: 'Adidas', price: 720000, condition: 'Bekas 9/10', img: 'img/6.jpg' },
    { id: 7, name: 'Dunk Low', brand: 'Nike', price: 1450000, condition: 'Bekas 8/10', img: 'img/7.jpg' },
    { id: 8, name: 'Ozweego', brand: 'Adidas', price: 960000, condition: 'Bekas 7/10', img: 'img/8.jpg' }
  ];

  // ---------- STATE ----------
  let currentUser = null;
  let cart = [];

  // DOM refs
  const loginIcon = document.getElementById('loginIcon');
  const profileIcon = document.getElementById('profileIcon');
  const userBadge = document.getElementById('userBadge');
  const userNameDisplay = document.getElementById('userNameDisplay');
  const cartCount = document.getElementById('cartCount');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  // Popup elements
  const cartPopup = document.getElementById('cartPopup');
  const loginPopup = document.getElementById('loginPopup');
  const profilePopup = document.getElementById('profilePopup');
  const closeCart = document.getElementById('closeCartPopup');
  const closeLogin = document.getElementById('closeLoginPopup');
  const closeProfile = document.getElementById('closeProfilePopup');
  const cartItemsDiv = document.getElementById('cartItems');
  const cartTotalDiv = document.getElementById('cartTotal');

  // ---------- HAMBURGER MENU ----------
  function toggleMobileMenu() {
    navLinks.classList.toggle('open');
    navOverlay.classList.toggle('active');
    const icon = hamburgerBtn.querySelector('i');
    if (navLinks.classList.contains('open')) {
      icon.className = 'fas fa-times';
    } else {
      icon.className = 'fas fa-bars';
    }
  }

  function closeMobileMenu() {
    navLinks.classList.remove('open');
    navOverlay.classList.remove('active');
    const icon = hamburgerBtn.querySelector('i');
    icon.className = 'fas fa-bars';
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
  }
  if (navOverlay) {
    navOverlay.addEventListener('click', closeMobileMenu);
  }

  // Close menu when a link is clicked (on mobile)
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 992) {
        closeMobileMenu();
      }
    });
  });

  // ---------- RENDER PRODUK ----------
  function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = products.map(p => `
      <div class="card" data-id="${p.id}">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <h4>${p.name}</h4>
        <div class="brand">${p.brand}</div>
        <div class="price">Rp ${p.price.toLocaleString()}</div>
        <span class="condition">${p.condition}</span><br>
        <button class="btn-sm add-to-cart" data-id="${p.id}"><i class="fas fa-cart-plus"></i> Beli</button>
      </div>
    `).join('');

    // Attach add to cart events
    document.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = parseInt(btn.dataset.id);
        const product = products.find(p => p.id === id);
        if (!product) return;
        if (!currentUser) {
          alert('Silakan login terlebih dahulu!');
          openLoginPopup();
          return;
        }
        addToCart(product);
      });
    });
  }

  // ---------- CART ----------
  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    openCartPopup();
  }

  function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
    renderCartPopup();
  }

  function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCount) cartCount.textContent = totalQty;
    renderCartPopup();
  }

  function renderCartPopup() {
    if (!cartItemsDiv) return;
    if (cart.length === 0) {
      cartItemsDiv.innerHTML = '<p style="text-align:center; color:#6b7a8f;">Keranjang kosong</p>';
      cartTotalDiv.textContent = 'Total: Rp 0';
      return;
    }
    let html = '';
    let total = 0;
    cart.forEach(item => {
      total += item.price * item.qty;
      html += `
        <div class="cart-item">
          <span>${item.name} × ${item.qty}</span>
          <span>Rp ${(item.price * item.qty).toLocaleString()} 
            <button style="background:none; border:none; color:#e74c3c; cursor:pointer;" class="remove-cart-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
          </span>
        </div>
      `;
    });
    cartItemsDiv.innerHTML = html;
    cartTotalDiv.textContent = `Total: Rp ${total.toLocaleString()}`;
    
    document.querySelectorAll('.remove-cart-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.dataset.id);
        removeFromCart(id);
      });
    });
  }

  // ---------- POPUP CONTROLS ----------
  function openCartPopup() { if (cartPopup) cartPopup.classList.add('active'); }
  function closeCartPopup() { if (cartPopup) cartPopup.classList.remove('active'); }
  function openLoginPopup() { if (loginPopup) loginPopup.classList.add('active'); }
  function closeLoginPopup() { if (loginPopup) loginPopup.classList.remove('active'); }
  function openProfilePopup() { 
    if (!currentUser) { alert('Silakan login dulu.'); return; }
    const nameEl = document.getElementById('profileName');
    const emailEl = document.getElementById('profileEmail');
    if (nameEl) nameEl.textContent = currentUser.name;
    if (emailEl) emailEl.textContent = currentUser.name + '@eskicks.id';
    if (profilePopup) profilePopup.classList.add('active'); 
  }
  function closeProfilePopup() { if (profilePopup) profilePopup.classList.remove('active'); }

  if (closeCart) closeCart.addEventListener('click', closeCartPopup);
  if (closeLogin) closeLogin.addEventListener('click', closeLoginPopup);
  if (closeProfile) closeProfile.addEventListener('click', closeProfilePopup);

  // Click outside to close
  [cartPopup, loginPopup, profilePopup].forEach(popup => {
    if (popup) {
      popup.addEventListener('click', (e) => {
        if (e.target === popup) popup.classList.remove('active');
      });
    }
  });

  // ---------- LOGIN / REGISTER ----------
  let isLoginMode = true;
  const authTitle = document.getElementById('authTitle');
  const authSub = document.getElementById('authSub');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const toggleText = document.getElementById('toggleText');
  const toggleLink = document.getElementById('toggleAuthMode');
  const authForm = document.getElementById('authForm');
  const authName = document.getElementById('authName');
  const authPassword = document.getElementById('authPassword');

  function setAuthMode(login) {
    isLoginMode = login;
    if (login) {
      if (authTitle) authTitle.innerHTML = '<i class="fas fa-user-circle"></i> Login';
      if (authSub) authSub.textContent = 'Masuk ke akun Es Kicks';
      if (authSubmitBtn) authSubmitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Masuk';
      if (toggleText) toggleText.textContent = 'Belum punya akun?';
      if (toggleLink) toggleLink.textContent = 'Daftar sekarang';
    } else {
      if (authTitle) authTitle.innerHTML = '<i class="fas fa-user-plus"></i> Daftar';
      if (authSub) authSub.textContent = 'Buat akun baru';
      if (authSubmitBtn) authSubmitBtn.innerHTML = '<i class="fas fa-user-plus"></i> Daftar';
      if (toggleText) toggleText.textContent = 'Sudah punya akun?';
      if (toggleLink) toggleLink.textContent = 'Login';
    }
  }

  if (toggleLink) {
    toggleLink.addEventListener('click', (e) => {
      e.preventDefault();
      setAuthMode(!isLoginMode);
    });
  }

  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = authName.value.trim();
      const pass = authPassword.value.trim();
      if (!name || !pass) { alert('Nama dan password harus diisi.'); return; }
      
      if (isLoginMode) {
        if (localStorage.getItem('user_' + name) === pass) {
          currentUser = { name };
          localStorage.setItem('esKicksUser', JSON.stringify(currentUser));
          alert('✅ Login berhasil!');
          closeLoginPopup();
          updateUI();
        } else {
          alert('❌ Nama atau password salah.');
        }
      } else {
        if (localStorage.getItem('user_' + name)) {
          alert('❌ Nama sudah terdaftar.');
          return;
        }
        localStorage.setItem('user_' + name, pass);
        currentUser = { name };
        localStorage.setItem('esKicksUser', JSON.stringify(currentUser));
        alert('🎉 Akun berhasil dibuat!');
        closeLoginPopup();
        updateUI();
      }
      authName.value = ''; 
      authPassword.value = '';
    });
  }

  // ---------- LOGOUT ----------
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      currentUser = null;
      localStorage.removeItem('esKicksUser');
      cart = [];
      updateCartUI();
      closeProfilePopup();
      updateUI();
      alert('Anda telah logout.');
    });
  }

  // ---------- UPDATE UI ----------
  function updateUI() {
    if (currentUser) {
      if (userBadge) userBadge.style.display = 'inline-flex';
      if (userNameDisplay) userNameDisplay.textContent = currentUser.name;
      if (loginIcon) loginIcon.style.display = 'none';
      if (profileIcon) profileIcon.style.display = 'inline';
    } else {
      if (userBadge) userBadge.style.display = 'none';
      if (loginIcon) loginIcon.style.display = 'inline';
      if (profileIcon) profileIcon.style.display = 'none';
    }
    updateCartUI();
  }

  // ---------- NAV ICON EVENTS ----------
  const cartIcon = document.getElementById('cartIcon');
  if (cartIcon) {
    cartIcon.addEventListener('click', (e) => {
      e.preventDefault();
      if (!currentUser) { alert('Login dulu untuk melihat keranjang.'); return; }
      openCartPopup();
    });
  }

  if (loginIcon) {
    loginIcon.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentUser) { openProfilePopup(); return; }
      setAuthMode(true);
      openLoginPopup();
    });
  }

  if (profileIcon) {
    profileIcon.addEventListener('click', (e) => {
      e.preventDefault();
      openProfilePopup();
    });
  }

  // ---------- CHECKOUT ----------
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) { alert('Keranjang kosong!'); return; }
      alert('✅ Pembayaran berhasil (demo)! Terima kasih telah berbelanja di Es Kicks.');
      cart = [];
      updateCartUI();
      closeCartPopup();
    });
  }

  // ---------- INIT ----------
  function init() {
    const saved = localStorage.getItem('esKicksUser');
    if (saved) {
      try { currentUser = JSON.parse(saved); } catch { currentUser = null; }
    }
    
    // Render products on current page
    renderProducts();
    updateUI();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();