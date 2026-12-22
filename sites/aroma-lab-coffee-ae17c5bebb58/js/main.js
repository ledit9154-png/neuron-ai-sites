document.addEventListener('DOMContentLoaded', () => {
  // Каталог товаров и напитков кофейни
  const products = [
    {
      id: 1,
      name: 'Эспрессо Спешелти',
      category: 'espresso',
      price: 220,
      badge: 'Хит',
      description: 'Яркий эспрессо двойной экстракции с нотами бергамота и темного шоколада.',
      tastingNotes: 'Цитрус, шоколад, карамель',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      name: 'Капучино на миндальном',
      category: 'espresso',
      price: 340,
      badge: 'Популярное',
      description: 'Идеальный баланс эспрессо и бархатистого растительного миндального молока.',
      tastingNotes: 'Марципан, сливки, орех',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      name: 'Фильтр-кофе Эфиопия',
      category: 'filter',
      price: 280,
      badge: 'Свежий лот',
      description: 'Чистый чашечный профиль через воронку V60. Легкое тело и цветочный аромат.',
      tastingNotes: 'Жасмин, персик, бергамот',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      name: 'Аэроспресс Колумбия',
      category: 'filter',
      price: 300,
      badge: 'Крафт',
      description: 'Плотный насыщенный напиток с яркой фруктовой кислинкой и долгим послевкусием.',
      tastingNotes: 'Красное яблоко, карамель, мед',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 5,
      name: 'Зерно Эфиопия Иргачеффе (250г)',
      category: 'beans',
      price: 1250,
      badge: 'Обжарка 48ч',
      description: 'Свежеобжаренное зерно для домашней эспрессо-машины или капельной кофеварки.',
      tastingNotes: 'Цитрусовые цукаты, жасмин',
      image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 6,
      name: 'Зерно Колумбия Уила (250г)',
      category: 'beans',
      price: 1150,
      badge: 'Хит продаж',
      description: 'Сладкий сбалансированный лот с нотами молочного шоколада и орехов.',
      tastingNotes: 'Молочный шоколад, фундук',
      image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 7,
      name: 'Матча Латте Церемониальный',
      category: 'espresso',
      price: 360,
      badge: 'Superfood',
      description: 'Японская зеленая матча высшего сорта на органическом кокосовом молоке.',
      tastingNotes: 'Умами, сливки, травы',
      image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 8,
      name: 'Морковный кейк с грецким орехом',
      category: 'dessert',
      price: 320,
      badge: 'Vegan',
      description: 'Нежный бисквит с пряностями, грецким орехом и кремом из кешью.',
      tastingNotes: 'Корица, морковь, ваниль',
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=80'
    }
  ];

  let cart = [];

  // DOM Элементы
  const productGrid = document.getElementById('productGrid');
  const searchInput = document.getElementById('searchInput');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const emptyState = document.getElementById('emptyState');
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  const cartBtn = document.getElementById('cartBtn');
  const cartModal = document.getElementById('cartModal');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartCount = document.getElementById('cartCount');
  const cartTotalPrice = document.getElementById('cartTotalPrice');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const productModal = document.getElementById('productModal');
  const productModalContent = document.getElementById('productModalContent');
  const toastNotification = document.getElementById('toastNotification');
  const bookingForm = document.getElementById('bookingForm');
  const formNotice = document.getElementById('formNotice');

  // Рендер товаров
  function renderProducts(items) {
    if (!productGrid) return;
    productGrid.innerHTML = '';
    if (items.length === 0) {
      emptyState.classList.remove('hidden');
      return;
    }
    emptyState.classList.add('hidden');

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-img" data-id="${item.id}" role="button" tabindex="0" aria-label="Открыть детально ${item.name}">
          <span class="product-badge">${item.badge}</span>
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="product-body">
          <button class="product-title" data-id="${item.id}">${item.name}</button>
          <p class="product-desc">${item.description}</p>
          <div class="product-footer">
            <span class="product-price">${item.price} ₽</span>
            <button class="btn btn-sm btn-primary add-to-cart-btn" data-id="${item.id}">В корзину</button>
          </div>
        </div>
      `;
      productGrid.appendChild(card);
    });

    // Привязка событий к новым карточкам
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        addToCart(id);
      });
    });

    document.querySelectorAll('.product-img, .product-title').forEach(el => {
      el.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        openProductModal(id);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const id = parseInt(e.currentTarget.dataset.id);
          openProductModal(id);
        }
      });
    });
  }

  // Фильтрация и поиск
  let currentCategory = 'all';
  let currentSearchQuery = '';

  function filterProducts() {
    let filtered = products;
    if (currentCategory !== 'all') {
      filtered = filtered.filter(p => p.category === currentCategory);
    }
    if (currentSearchQuery.trim() !== '') {
      const q = currentSearchQuery.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    renderProducts(filtered);
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      tabBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentCategory = e.target.dataset.filter;
      filterProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      filterProducts();
    });
  }

  // Корзина
  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
    showToast(`Добавлено: ${product.name}`);
  }

  // Кнопка напитка дня
  document.querySelectorAll('.add-drink-of-day').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const name = e.target.dataset.name;
      const price = parseInt(e.target.dataset.price);
      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ id: 999, name, price, quantity: 1, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80' });
      }
      updateCartUI();
      showToast(`Добавлено: ${name}`);
    });
  });

  function updateCartUI() {
    if (!cartCount || !cartItemsList || !cartTotalPrice) return;
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;

    cartItemsList.innerHTML = '';
    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 20px;">Ваша корзина пуста</p>';
      cartTotalPrice.textContent = '0 ₽';
      return;
    }

    let totalPrice = 0;
    cart.forEach(item => {
      totalPrice += item.price * item.quantity;
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span class="cart-item-price">${item.price} ₽ × ${item.quantity}</span>
        </div>
        <div class="cart-item-controls">
          <button class="quantity-btn dec-qty" data-id="${item.id}" aria-label="Уменьшить количество">-</button>
          <span>${item.quantity}</span>
          <button class="quantity-btn inc-qty" data-id="${item.id}" aria-label="Увеличить количество">+</button>
        </div>
      `;
      cartItemsList.appendChild(div);
    });

    cartTotalPrice.textContent = `${totalPrice} ₽`;

    // Привязка событий к кнопкам количества в корзине
    cartItemsList.querySelectorAll('.dec-qty').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        changeQty(id, -1);
      });
    });
    cartItemsList.querySelectorAll('.inc-qty').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        changeQty(id, 1);
      });
    });
  }

  function changeQty(id, delta) {
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
      cart[index].quantity += delta;
      if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
      }
      updateCartUI();
    }
  }

  // Открытие/закрытие модалки корзины
  if (cartBtn && cartModal && closeCartBtn) {
    cartBtn.addEventListener('click', () => cartModal.classList.add('active'));
    closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
    cartModal.addEventListener('click', (e) => {
      if (e.target === cartModal) cartModal.classList.remove('active');
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Корзина пуста');
        return;
      }
      showToast('Самовывоз оформлен! Ждем вас в Aroma Lab.');
      cart = [];
      updateCartUI();
      if (cartModal) cartModal.classList.remove('active');
    });
  }

  // Модальное окно товара
  function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product || !productModalContent || !productModal) return;

    productModalContent.innerHTML = `
      <button class="product-modal-close" id="closeProductModal" aria-label="Закрыть модальное окно">&times;</button>
      <div class="modal-product-grid">
        <div class="modal-product-img">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-product-info">
          <span class="badge-tag">${product.badge}</span>
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <p><strong>Ноты вкуса:</strong> ${product.tastingNotes}</p>
          <div class="modal-price-row">
            <span class="modal-price">${product.price} ₽</span>
            <button class="btn btn-primary" id="modalAddBtn" data-id="${product.id}">Добавить в корзину</button>
          </div>
        </div>
      </div>
    `;
    productModal.classList.add('active');

    const closeBtn = document.getElementById('closeProductModal');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        productModal.classList.remove('active');
      });
    }

    const addBtn = document.getElementById('modalAddBtn');
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        addToCart(parseInt(e.target.dataset.id));
        productModal.classList.remove('active');
      });
    }
  }

  if (productModal) {
    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) productModal.classList.remove('active');
    });
  }

  // Toast уведомление
  function showToast(text) {
    if (!toastNotification) return;
    toastNotification.textContent = text;
    toastNotification.classList.add('active');
    setTimeout(() => {
      toastNotification.classList.remove('active');
    }, 3000);
  }

  // Мобильное меню
  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // Обработка формы бронирования
  if (bookingForm && formNotice) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value;
      const phone = document.getElementById('clientPhone').value;
      const type = document.getElementById('bookType').value;

      const typeText = type === 'table' ? 'бронирование столика' : (type === 'pickup' ? 'заказ навынос' : 'дегустация зерен');
      formNotice.textContent = `Спасибо, ${name}! Ваша заявка (${typeText}) успешно отправлена (демо-режим). Мы свяжемся с вами по номеру ${phone}.`;
      bookingForm.reset();
    });
  }

  // Анимированные счетчики в hero
  const stats = document.querySelectorAll('.stat-num');
  stats.forEach(stat => {
    const target = parseInt(stat.dataset.count);
    const suffix = stat.dataset.suffix || '';
    let current = 0;
    const increment = target / 40;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        stat.textContent = target + suffix;
        clearInterval(timer);
      } else {
        stat.textContent = Math.floor(current) + suffix;
      }
    }, 40);
  });

  // Первоначальный рендер
  renderProducts(products);
});