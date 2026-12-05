const dishes = [
  {
    id: 1,
    category: "Пицца",
    name: "Пицца Маргарита",
    description: "Классическая пицца с томатным соусом, моцареллой и свежим базиликом.",
    price: 590,
    rating: "4.8 (128)",
    badge: "Хит",
    tag: "Вегетарианское",
    image: "images/margarita.png",
    ingredients: "Тесто на закваске, томаты пелати, сыр моцарелла, оливковое масло, базилик.",
    nutrition: "Белки: 11 г | Жиры: 9 г | Углеводы: 31 г | 250 ккал"
  },
  {
    id: 2,
    category: "Паста",
    name: "Паста Карбонара",
    description: "Спагетти с хрустящим беконом, пармезаном и нежным сливочно-яичным соусом.",
    price: 620,
    rating: "4.7 (96)",
    badge: "",
    tag: "Популярное",
    image: "images/carbonara.png",
    ingredients: "Спагетти из твёрдых сортов пшеницы, бекон, сыр пармезан, желток, чёрный перец.",
    nutrition: "Белки: 14 г | Жиры: 18 г | Углеводы: 29 г | 340 ккал"
  },
  {
    id: 3,
    category: "Салаты",
    name: "Салат Цезарь",
    description: "Куриное филе на гриле, сыр пармезан, листья романо, гренки и соус Цезарь.",
    price: 520,
    rating: "4.6 (74)",
    badge: "",
    tag: "С курицей",
    image: "images/salat.png",
    ingredients: "Куриная грудка, салат романо, томаты черри, пшеничные крутоны, пармезан, соус Цезарь.",
    nutrition: "Белки: 16 г | Жиры: 12 г | Углеводы: 14 г | 230 ккал"
  },
  {
    id: 4,
    category: "Закуски",
    name: "Брускетта с томатами",
    description: "Хрустящий чиабатта-хлеб, спелые томаты, базилик и оливковое масло первого отжима.",
    price: 320,
    rating: "4.5 (62)",
    badge: "",
    tag: "Вегетарианское",
    image: "images/brysketa.png",
    ingredients: "Чиабатта, томаты бакинские, чеснок, базилик, бальзамический крем, оливковое масло.",
    nutrition: "Белки: 5 г | Жиры: 7 г | Углеводы: 26 г | 190 ккал"
  },
  {
    id: 5,
    category: "Пицца",
    name: "Пицца Пепперони",
    description: "Пикантная пицца с колбасками пепперони, томатным соусом и тягучей моцареллой.",
    price: 650,
    rating: "4.9 (115)",
    badge: "Острая",
    tag: "Популярное",
    image: "images/peperoni.png",
    ingredients: "Тесто, томатный соус, сыр моцарелла, острая салями пепперони, орегано.",
    nutrition: "Белки: 13 г | Жиры: 15 г | Углеводы: 30 г | 310 ккал"
  },
  {
    id: 6,
    category: "Паста",
    name: "Паста с морепродуктами",
    description: "Тигровые креветки, мидии и кольца кальмара в ароматном сливочно-чесночном соусе.",
    price: 750,
    rating: "4.9 (88)",
    badge: "Шеф-выбор",
    tag: "Морепродукты",
    image: "images/pastamore.png",
    ingredients: "Лингвини, креветки, мидии, кальмары, сливки, чеснок, белое вино, петрушка.",
    nutrition: "Белки: 17 г | Жиры: 11 г | Углеводы: 28 г | 285 ккал"
  },
  {
    id: 7,
    category: "Супы",
    name: "Крем-суп из тыквы",
    description: "Нежный бархатистый суп-пюре из запечённой тыквы со сливками и тыквенными семечками.",
    price: 390,
    rating: "4.8 (61)",
    badge: "",
    tag: "Вегетарианское",
    image: "images/kremsyp.png",
    ingredients: "Тыква мускатная, сливки 20%, овощной бульон, мускатный орех, тыквенные семечки.",
    nutrition: "Белки: 4 г | Жиры: 8 г | Углеводы: 16 г | 155 ккал"
  },
  {
    id: 8,
    category: "Десерты",
    name: "Тирамису",
    description: "Классический итальянский десерт с сыром маскарпоне, печеньем савоярди и эспрессо.",
    price: 420,
    rating: "4.9 (142)",
    badge: "Хит",
    tag: "Десерт",
    image: "images/tiramisy.png",
    ingredients: "Сыр маскарпоне, печенье савоярди, кофе эспрессо, какао-порошок, сливки.",
    nutrition: "Белки: 6 г | Жиры: 19 г | Углеводы: 27 г | 305 ккал"
  },
  {
    id: 9,
    category: "Напитки",
    name: "Капучино Классический",
    description: "Ароматный эспрессо из свежеобжаренной арабики с пышной молочной пенкой.",
    price: 240,
    rating: "4.8 (54)",
    badge: "",
    tag: "Горячий напиток",
    image: "images/kapychino.png",
    ingredients: "Зерновой кофе 100% арабика, цельное пастеризованное молоко.",
    nutrition: "Белки: 3 г | Жиры: 3.5 г | Углеводы: 5 г | 65 ккал"
  }
];

const categories = [
  { id: "Все блюда", label: "🍴 Все блюда" },
  { id: "Пицца", label: "🍕 Пицца" },
  { id: "Паста", label: "🍝 Паста" },
  { id: "Салаты", label: "🥗 Салаты" },
  { id: "Закуски", label: "🥖 Закуски" },
  { id: "Супы", label: "🍲 Супы" },
  { id: "Десерты", label: "🍰 Десерты" },
  { id: "Напитки", label: "☕ Напитки" }
];


const state = {
  selectedCategory: "Все блюда",
  searchQuery: "",
  onlyFavorites: false,
  favorites: new Set(),
  cart: [],
  promoApplied: false
};


function formatPrice(value) {
  return `${Math.round(value).toLocaleString("ru-RU")} ₽`;
}


function showCartMessage(text, type = "success") {
  const box = document.querySelector("#cartStatusMessage");
  box.textContent = text;
  box.className = `status-message ${type}`;
  box.classList.remove("hidden");

  clearTimeout(box.hideTimer);
  box.hideTimer = setTimeout(() => {
    box.classList.add("hidden");
  }, 3500);
}


function renderCategories() {
  const container = document.querySelector("#categoriesBar");
  container.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "category-chip";
    if (!state.onlyFavorites && state.selectedCategory === cat.id) {
      btn.classList.add("active");
    }
    btn.textContent = cat.label;

    btn.addEventListener("click", () => {
      state.selectedCategory = cat.id;
      state.onlyFavorites = false;
      document.querySelector("#favFilterBtn").classList.remove("active");
      renderCategories();
      renderCatalog();
    });

    container.appendChild(btn);
  });
}


function renderCatalog() {
  const grid = document.querySelector("#catalogGrid");
  grid.innerHTML = "";

  const filtered = dishes.filter((dish) => {
    const matchesCategory =
      state.selectedCategory === "Все блюда" || dish.category === state.selectedCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(state.searchQuery) ||
      dish.description.toLowerCase().includes(state.searchQuery);
    const matchesFav = !state.onlyFavorites || state.favorites.has(dish.id);

    return matchesCategory && matchesSearch && matchesFav;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-cart";
    empty.style.gridColumn = "1 / -1";
    empty.innerHTML =
      "<strong>Блюда не найдены</strong>Попробуйте выбрать другую категорию или изменить поисковый запрос.";
    grid.appendChild(empty);
    return;
  }
  filtered.forEach((dish) => {
    const cartEntry = state.cart.find((item) => item.dishId === dish.id);
    const isFav = state.favorites.has(dish.id);

    let tagClass = "dish-card__tag";
    if (dish.tag === "Вегетарианское") {
      tagClass += " tag-veg";
    } else if (dish.tag === "Популярное") {
      tagClass += " tag-popular";
    } else if (dish.tag === "Морепродукты") {
      tagClass += " tag-seafood";
    }

    const card = document.createElement("article");
    card.className = `dish-card ${cartEntry ? "in-cart" : ""}`;

    card.innerHTML = `
      <div class="dish-card__image-wrap" data-open-id="${dish.id}">
        <img src="${dish.image}" alt="${dish.name}">
        ${dish.badge ? `<span class="dish-card__badge">${dish.badge}</span>` : ""}
        <button class="dish-card__fav" data-fav-id="${dish.id}" title="В избранное">
          ${isFav ? "❤️" : "🤍"}
        </button>
      </div>
      <div class="dish-card__body">
        <h3 class="dish-card__title" data-open-id="${dish.id}">${dish.name}</h3>
        <p class="dish-card__desc">${dish.description}</p>
        <div class="dish-card__meta">
          <span class="${tagClass}">${dish.tag}</span>
          <span>⭐ ${dish.rating}</span>
        </div>
        <div class="dish-card__footer">
          <span class="dish-card__price">${formatPrice(dish.price)}</span>
          <button class="btn btn-primary" data-add-id="${dish.id}">
            ${cartEntry ? `В заказе (${cartEntry.quantity})` : "+ В заказ"}
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });


}

function addToCart(dishId) {
  const dish = dishes.find((d) => d.id === dishId);
  if (!dish) return;

  const existing = state.cart.find((item) => item.dishId === dishId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ dishId, quantity: 1 });
  }

  renderCatalog();
  renderCart();
}


function changeQuantity(dishId, delta) {
  const index = state.cart.findIndex((item) => item.dishId === dishId);
  if (index === -1) return;

  const newQty = state.cart[index].quantity + delta;

  if (newQty <= 0) {
    state.cart.splice(index, 1);
    showCartMessage("Позиция удалена из заказа.", "success");
  } else {
    state.cart[index].quantity = newQty;
  }

  renderCatalog();
  renderCart();
}


function removeFromCart(dishId) {
  state.cart = state.cart.filter((item) => item.dishId !== dishId);
  renderCatalog();
  renderCart();
}


function renderCart() {
  const itemsContainer = document.querySelector("#cartItems");
  const totalQtyEl = document.querySelector("#cartTotalQty");
  const headerQtyEl = document.querySelector("#headerCartCount");
  const subtotalEl = document.querySelector("#subtotalPrice");
  const discountRow = document.querySelector("#discountRow");
  const discountAmountEl = document.querySelector("#discountAmount");
  const totalEl = document.querySelector("#totalPrice");
  const deliveryNote = document.querySelector("#deliveryNote");

  itemsContainer.innerHTML = "";

  let totalQty = 0;
  let subtotal = 0;

  if (state.cart.length === 0) {
    const emptyMsg = document.createElement("div");
    emptyMsg.className = "empty-cart";
    emptyMsg.innerHTML =
      "<strong>Ваш заказ пока пуст</strong>Выберите понравившиеся блюда из меню слева, чтобы добавить их в корзину.";
    itemsContainer.appendChild(emptyMsg);
  } else {
    state.cart.forEach((entry) => {
      const dish = dishes.find((d) => d.id === entry.dishId);
      if (!dish) return;

      totalQty += entry.quantity;
      subtotal += dish.price * entry.quantity;

      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${dish.image}" alt="${dish.name}">
        <div class="cart-item__info">
          <div class="cart-item__title">${dish.name}</div>
          <div class="cart-item__price">${formatPrice(dish.price)} × ${entry.quantity} = <strong>${formatPrice(dish.price * entry.quantity)}</strong></div>
          <div class="cart-item__controls">
            <button class="qty-btn" data-dec-id="${dish.id}" aria-label="Уменьшить">−</button>
            <span class="qty-value">${entry.quantity}</span>
            <button class="qty-btn" data-inc-id="${dish.id}" aria-label="Увеличить">+</button>
          </div>
        </div>
        <button class="remove-btn" data-remove-id="${dish.id}" title="Удалить позицию">🗑️</button>
      `;

      itemsContainer.appendChild(row);
    });
  }

  const discount = state.promoApplied && subtotal > 0 ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  totalQtyEl.textContent = totalQty;
  headerQtyEl.textContent = totalQty;
  subtotalEl.textContent = formatPrice(subtotal);

  if (discount > 0) {
    discountRow.classList.remove("hidden");
    discountAmountEl.textContent = `- ${formatPrice(discount)}`;
  } else {
    discountRow.classList.add("hidden");
  }

  totalEl.textContent = formatPrice(finalTotal);

  if (finalTotal >= 2000) {
    deliveryNote.textContent = "🎉 Вам доступна бесплатная доставка!";
  } else if (finalTotal > 0) {
    deliveryNote.textContent = `🚚 До бесплатной доставки не хватает ${formatPrice(2000 - finalTotal)}`;
  } else {
    deliveryNote.textContent = "🚚 Бесплатная доставка при заказе от 2 000 ₽";
  }
}


function openDishModal(dishId) {
  const dish = dishes.find((d) => d.id === dishId);
  if (!dish) return;

  const modal = document.querySelector("#dishModal");
  const body = document.querySelector("#dishModalBody");

  body.innerHTML = `
    <img src="${dish.image}" alt="${dish.name}">
    <h3>${dish.name}</h3>
    <p>${dish.description}</p>
    <div class="dish-modal-specs">
      <p><strong>Состав:</strong> ${dish.ingredients}</p>
      <p style="margin-top: 6px;"><strong>Пищевая ценность (на 100 г):</strong> ${dish.nutrition}</p>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <strong style="font-size: 20px;">${formatPrice(dish.price)}</strong>
      <button class="btn btn-primary" id="modalAddBtn">+ Добавить в заказ</button>
    </div>
  `;

  body.querySelector("#modalAddBtn").addEventListener("click", () => {
    addToCart(dish.id);
    modal.classList.add("hidden");
  });

  modal.classList.remove("hidden");
}

function initEvents() {
  
  document.querySelector("#catalogGrid").addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addId));
      return;
    }

    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      const id = Number(favBtn.dataset.favId);
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
      } else {
        state.favorites.add(id);
      }
      document.querySelector("#favCount").textContent = state.favorites.size;
      renderCatalog();
      return;
    }

    const openTrigger = e.target.closest("[data-open-id]");
    if (openTrigger) {
      openDishModal(Number(openTrigger.dataset.openId));
    }
  });

  
  document.querySelector("#cartItems").addEventListener("click", (e) => {
    const incBtn = e.target.closest("[data-inc-id]");
    if (incBtn) {
      changeQuantity(Number(incBtn.dataset.incId), 1);
      return;
    }

    const decBtn = e.target.closest("[data-dec-id]");
    if (decBtn) {
      changeQuantity(Number(decBtn.dataset.decId), -1);
      return;
    }

    const remBtn = e.target.closest("[data-remove-id]");
    if (remBtn) {
      removeFromCart(Number(remBtn.dataset.removeId));
    }
  });

  
  document.querySelector("#clearCartBtn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      showCartMessage("Корзина уже пуста.", "error");
      return;
    }
    state.cart = [];
    state.promoApplied = false;
    document.querySelector("#promoInput").value = "";
    renderCatalog();
    renderCart();
    showCartMessage("Заказ очищен.", "success");
  });

  
  document.querySelector("#promoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.querySelector("#promoInput").value.trim().toUpperCase();

    if (!code) {
      showCartMessage("Введите промокод перед применением.", "error");
      return;
    }
    if (state.cart.length === 0) {
      showCartMessage("Добавьте хотя бы одно блюдо для применения промокода.", "error");
      return;
    }
    if (code === "BELLA10") {
      state.promoApplied = true;
      renderCart();
      showCartMessage("Промокод BELLA10 применён! Скидка 10%.", "success");
    } else {
      showCartMessage("Неверный промокод. Попробуйте BELLA10.", "error");
    }
  });

  
  document.querySelector("#checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      showCartMessage("Невозможно оформить пустой заказ. Добавьте блюда из меню.", "error");
      return;
    }
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    state.cart = [];
    state.promoApplied = false;
    document.querySelector("#promoInput").value = "";
    renderCatalog();
    renderCart();
    showCartMessage(`Заказ №${orderNumber} успешно оформлен! Ожидайте доставку.`, "success");
  });

  
  document.querySelector("#searchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderCatalog();
  });

  document.querySelector("#favFilterBtn").addEventListener("click", (e) => {
    state.onlyFavorites = !state.onlyFavorites;
    e.currentTarget.classList.toggle("active", state.onlyFavorites);
    renderCategories();
    renderCatalog();
  });

  document.querySelector("#scrollToCartBtn").addEventListener("click", () => {
    document.querySelector("#cartPanel").scrollIntoView({ behavior: "smooth" });
  });

  
  document.querySelector("#sidebarNav").addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-item");
    if (!btn) return;

    document.querySelectorAll(".nav-item").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");

    const section = btn.dataset.section;
    const infoBanner = document.querySelector("#infoBanner");

    if (section === "cart-focus") {
      infoBanner.classList.add("hidden");
      document.querySelector("#cartPanel").scrollIntoView({ behavior: "smooth" });
    } else if (section === "promo") {
      infoBanner.textContent = "🎁 Акция дня: используйте промокод BELLA10 в корзине и получите скидку 10% на весь заказ!";
      infoBanner.classList.remove("hidden");
    } else if (section === "about") {
      infoBanner.textContent = "ℹ️ Bella Italia — аутентичный ресторан итальянской кухни. Готовим пиццу на дровах и пасту ручной работы с 2015 года.";
      infoBanner.classList.remove("hidden");
        } else if (section === "contacts") {
      infoBanner.textContent = "📍 Адрес: г. Йошкар-Ола, б-р Чавайна, 10 | Телефон: +7 (917) 701-45-67 | Работаем ежедневно с 10:00 до 23:00.";
      infoBanner.classList.remove("hidden");
    } else {
      infoBanner.classList.add("hidden");
    }
  });

  
  document.querySelector("#closeDishModal").addEventListener("click", () => {
    document.querySelector("#dishModal").classList.add("hidden");
  });

  
  const bookingModal = document.querySelector("#bookingModal");
  const bookingFeedback = document.querySelector("#bookingFeedback");

  document.querySelector("#openBookingBtn").addEventListener("click", () => {
    bookingFeedback.classList.add("hidden");
    bookingModal.classList.remove("hidden");
  });

  [document.querySelector("#closeBookingModal"), document.querySelector("#cancelBookingBtn")].forEach((btn) => {
    btn.addEventListener("click", () => bookingModal.classList.add("hidden"));
  });

  document.querySelector("#bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const date = document.querySelector("#bookingDate").value;
    const time = document.querySelector("#bookingTime").value;
    const guests = Number(document.querySelector("#bookingGuests").value);
    const name = document.querySelector("#bookingName").value.trim();
    const phone = document.querySelector("#bookingPhone").value.trim();

    if (!date || !time || !name || !phone) {
      bookingFeedback.textContent = "Пожалуйста, заполните все обязательные поля (*).";
      bookingFeedback.className = "form-feedback error";
      bookingFeedback.classList.remove("hidden");
      return;
    }

    if (guests < 1 || guests > 12) {
      bookingFeedback.textContent = "Количество гостей должно быть от 1 до 12 человек.";
      bookingFeedback.className = "form-feedback error";
      bookingFeedback.classList.remove("hidden");
      return;
    }

    bookingFeedback.textContent = `Столик на ${guests} чел. (${date} в ${time}) успешно забронирован на имя ${name}!`;
    bookingFeedback.className = "form-feedback success";
    bookingFeedback.classList.remove("hidden");
    e.target.reset();
  });
}


renderCategories();
renderCatalog();
renderCart();
initEvents();
