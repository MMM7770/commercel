const header = `
<header class="header"><div class="container">
  <a class="logo" href="index.html"><img src="img/logo (1).png" alt="Северянка"></a>
  <a class="catalog-btn" href="catalog.html"><span class="menu-icon"><i></i><i></i><i></i></span>Каталог</a>
  <label class="search"><input placeholder="Найти товар в Северянке..."><span>🔍</span></label>
  <nav class="header-actions">
    <a href="favorites.html"><span class="icon">♡</span><span>Избранное</span></a>
    <a href="all-products.html"><span class="icon">📦</span><span>Все товары</span></a>
    <a class="cart-link" href="cart.html"><span class="icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h2.2l2.1 11.1c.2 1 1.1 1.7 2.1 1.7h8.8c1 0 1.8-.7 2.1-1.6L21 7H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="19.5" r="1.5" fill="currentColor"/><circle cx="17" cy="19.5" r="1.5" fill="currentColor"/></svg></span><span class="badge">1</span><span>Корзина</span></a>
  </nav>
  <button class="user" id="open-login" style="border:0;background:none"><span class="avatar"><img src="img/73a72afa3b3294ff7bb2f45d2d03ac0d0fee5e5f.png" alt=""></span><span>Войти</span></button>
</div></header>`;

const footer = `
<footer class="footer"><div class="container">
  <a class="logo" href="index.html"><img src="img/logo (1).png" alt="Северянка"></a>
  <nav class="footer-links"><a href="about.html">О компании</a><a href="contacts.html">Контакты</a><a href="vacancies.html">Вакансии</a><a href="#">Статьи</a><a href="#">Политика обработки данных</a></nav>
  <div class="footer-right"><div class="social"><a>◎</a><a>В</a><a>f</a><a>◎</a></div><div>☎ &nbsp; 8 800 777 33 33</div></div>
</div></footer>`;

const modal = `
<div class="modal-backdrop" id="login-modal"><div class="login-modal"><button class="close" id="close-login">×</button><h2>Вход</h2><label>Телефон</label><input value="+7 912"><button class="submit">Вход</button><div class="links"><button>Регистрация</button><button>Забыли пароль?</button></div></div></div>`;

document.body.insertAdjacentHTML("afterbegin", header);
document.body.insertAdjacentHTML("beforeend", footer + modal);

document.getElementById("open-login").addEventListener("click", () => document.getElementById("login-modal").classList.add("open"));
document.getElementById("close-login").addEventListener("click", () => document.getElementById("login-modal").classList.remove("open"));
document.getElementById("login-modal").addEventListener("click", e => { if (e.target.id === "login-modal") e.currentTarget.classList.remove("open"); });

const products = [
  ["image.png","139,99 ₽","Блинчики с мясом «Северянка», 420 г","149,99 ₽",true],
  ["image (1).png","84,50 ₽","Молоко отборное «Простоквашино» 3.4–4.5%, 930 мл","89,99 ₽",true],
  ["image (2).png","199,90 ₽","Колбаса сырокопчёная «Сальчичон / Тоскана» нарезка, 150 г","219,90 ₽",true],
  ["image (4).png","124,90 ₽","Молоко сгущённое варёное «Егорка» 8.5%, 370 г","134,50 ₽",true],
  ["image (5).png","159,99 ₽","Масло сливочное «Простоквашино» 82%, 180 г","169,99 ₽",true],
  ["image (6).png","112,00 ₽","Йогурт «Fruttis» 5% персик-маракуйя и дыня, 4×115 г","119,90 ₽",false],
  ["image (7).png","112,00 ₽","Йогурт «Fruttis» 5% вишня и черника, 4×115 г","119,90 ₽",false],
  ["img (3).png","229,00 ₽","Крем-сыр «Dorblu à la crème» с голубой плесенью, 100 г","249,00 ₽",true],
  ["img (6).png","599,99 ₽","Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»","",false],
  ["img (7).png","49,39 ₽","Масло сливочное ПРОСТОКВАШИНО 82%","60,50 ₽",false],
  ["img (8).png","44,50 ₽","Г/Ц Блинчики с мясом вес","50,50 ₽",false],
  ["img (9).png","192,99 ₽","Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»","",false],
  ["img (10).png","29,99 ₽","Йогурт «Слобода» с фруктами","",false],
  ["img (11).png","29,99 ₽","Йогурт «Слобода» с фруктами","",false],
  ["img (12).png","139,99 ₽","Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»","",false],
  ["img (13).png","69,99 ₽","Молоко ПРОСТОКВАШИНО пастеризованное","140,50 ₽",true],
  ["img (14).png","77,99 ₽","Молоко сгущенное РОГАЧЕВ Егорка","168,50 ₽",true],
  ["img (15).png","192,99 ₽","Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»","",false]
];

function card(p, index) {
  const [file, price, name, old, sale] = p;
  const discount = old ? Math.round((1 - parseFloat(price.replace(",", ".")) / parseFloat(old.replace(",", "."))) * 100) : 0;
  return `<article class="product-card" data-product="${index}" data-name="${name.toLowerCase()}"><a class="photo" href="product.html"><img src="img/${file}" alt="${name}"><button class="heart" type="button" aria-label="В избранное">♡</button>${discount ? `<span class="discount">-${discount}%</span>` : ""}</a><div class="price-row"><div><strong>${price}</strong><span>С картой</span></div>${old ? `<div><del>${old}</del><span>Обычная</span></div>` : ""}</div><h3><a href="product.html">${name}</a></h3><div class="stars"><b>★★★★★</b> <span>(${index + 64})</span></div><button class="cart-btn" type="button" data-add="${index}">В корзину</button></article>`;
}

function renderGrid(id, from, count) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = products.slice(from, from + count).map((p, offset) => card(p, from + offset)).join("");
}

renderGrid("home-actions", 0, 4);
renderGrid("home-new", 4, 4);
renderGrid("all-products", 0, 8);
renderGrid("category-products", 8, 6);
renderGrid("favorite-products", 0, 6);
renderGrid("related-products", 0, 4);

const homeCategories = document.getElementById("home-categories");
if (homeCategories) {
  homeCategories.innerHTML = [
    ["Frame 34.png","Овощи и фрукты",false],
    ["Frame 21.png","Молочные продукты",true],
    ["Frame 32 (1).png","Мясо и колбаса",true],
    ["Frame 33.png","Хлеб и выпечка",false],
    ["Frame 32.png","Напитки",false],
    ["Frame 33 (1).png","Сладости",false]
  ].map(([image,name,wide]) => `<a class="category-card ${wide?"wide":""}" href="category.html"><img src="img/${image}" alt="${name}"><span>${name}</span></a>`).join("");
}

const cartKey = "sever-cart";
const favoriteKey = "sever-favorites";
let cart = JSON.parse(localStorage.getItem(cartKey) || "[]");
let favorites = JSON.parse(localStorage.getItem(favoriteKey) || "[]");

function saveCart() { localStorage.setItem(cartKey, JSON.stringify(cart)); updateHeaderCart(); }
function saveFavorites() { localStorage.setItem(favoriteKey, JSON.stringify(favorites)); updateFavoriteIcons(); }
function cartCount() { return cart.reduce((sum, item) => sum + item.qty, 0); }

function updateHeaderCart() {
  const badge = document.querySelector(".header-actions .badge");
  const count = cartCount();
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle("is-hidden", count === 0);
  }
  if (badge && count > 0) {
    badge.animate(
      [{transform:"scale(.6)"},{transform:"scale(1.25)"},{transform:"scale(1)"}],
      {duration:260,easing:"ease-out"}
    );
  }
  document.querySelectorAll("[data-add]").forEach(button => {
    const inCart = cart.some(item => item.id === Number(button.dataset.add));
    button.classList.toggle("active", inCart);
  });
}

function updateFavoriteIcons() {
  document.querySelectorAll(".product-card").forEach(card => {
    const id = Number(card.dataset.product);
    const heart = card.querySelector(".heart");
    if (!heart) return;
    const active = favorites.includes(id);
    heart.textContent = active ? "♥" : "♡";
    heart.classList.toggle("active", active);
  });
}

function addToCart(id) {
  const item = cart.find(row => row.id === id);
  if (item) item.qty += 1;
  else cart.push({id, qty: 1});
  saveCart();
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const id = Number(addButton.dataset.add);
    addToCart(id);
    addButton.classList.remove("added");
    addButton.classList.add("active");
    addButton.textContent = "В корзину";
  }

  const heart = event.target.closest(".heart");
  if (heart) {
    event.preventDefault();
    event.stopPropagation();
    const card = heart.closest(".product-card");
    const id = Number(card.dataset.product);
    favorites = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites, id];
    saveFavorites();
  }
});

updateHeaderCart();
updateFavoriteIcons();

const cartList = document.getElementById("cart-list");
function priceNumber(value) { return Number(value.replace(/[^\d,]/g, "").replace(",", ".")); }

function cartLineUnit(item) {
  if (item.id === 5) return 80.10;
  if (item.id === 2) return 89;
  return priceNumber(products[item.id][1]);
}

function renderCart() {
  if (!cartList) return;
  if (!cart.length) {
    cartList.innerHTML = '<div class="empty-cart">Корзина пуста</div>';
  } else {
    cartList.innerHTML = cart.map(item => {
      const p = products[item.id];
      return `<div class="cart-item" data-cart-id="${item.id}">
        <button class="check on" type="button" aria-label="Выбрать товар">✓</button>
        <a href="product.html"><img src="img/${p[0]}" alt="${p[2]}"></a>
        <div><a href="product.html"><b>${p[2]}</b></a><div style="font-size:11px;color:#777;margin-top:8px"><b>${p[1]}</b> за шт.</div></div>
        <div class="qty"><button type="button" data-qty="minus" aria-label="Уменьшить">−</button><b data-qty-value>${item.qty}</b><button type="button" data-qty="plus" aria-label="Увеличить">+</button></div>
        <b>${(cartLineUnit(item) * item.qty).toFixed(2).replace(".", ",")} ₽</b>
      </div>`;
    }).join("");
  }
  updateCartSummary();
}

function updateCartSummary() {
  const summary = document.querySelector(".summary");
  if (!summary) return;
  const count = cartCount();
  const subtotal = cart.reduce((sum, item) => sum + cartLineUnit(item) * item.qty, 0);
  const discount = count ? 8.01 : 0;
  const total = Math.max(0, subtotal - discount);
  summary.querySelectorAll("p")[1].innerHTML = `<span>${count} товар${count === 1 ? "" : "а"}</span><span>${subtotal.toFixed(2).replace(".", ",")} ₽</span>`;
  summary.querySelectorAll("p")[2].innerHTML = `<span>Скидка</span><span style="color:#ff5a3d">−${discount.toFixed(2).replace(".", ",")} ₽</span>`;
  summary.querySelector(".total").innerHTML = `<span>Итого</span><span>${total.toFixed(2).replace(".", ",")} ₽</span>`;
  const titleCount = document.querySelector(".page-title span");
  if (titleCount) titleCount.textContent = count;
}

if (cartList) {
  renderCart();
  cartList.addEventListener("click", event => {
    const button = event.target.closest("[data-qty]");
    if (!button) return;
    const row = button.closest(".cart-item");
    const id = Number(row.dataset.cartId);
    const item = cart.find(value => value.id === id);
    if (!item) return;
    if (button.dataset.qty === "plus") item.qty += 1;
    if (button.dataset.qty === "minus") item.qty -= 1;
    if (item.qty < 1) cart = cart.filter(value => value.id !== id);
    saveCart();
    renderCart();
  });
  cartList.addEventListener("click", event => {
    const check = event.target.closest(".check");
    if (check) {
      check.classList.toggle("on");
      check.textContent = check.classList.contains("on") ? "✓" : "";
    }
  });
}

const searchInput = document.querySelector(".search input");
if (searchInput) {
  const runSearch = () => {
    const query = searchInput.value.trim().toLowerCase();
    document.querySelectorAll(".product-card").forEach(card => {
      const name = card.dataset.name || card.querySelector("h3")?.textContent || "";
      card.style.display = !query || name.toLowerCase().includes(query) ? "" : "none";
    });
  };
  searchInput.addEventListener("input", runSearch);
  searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (!document.body.dataset.page || document.body.dataset.page === "home") {
        window.location.href = "category.html";
      }
      runSearch();
    }
  });
}

document.querySelectorAll(".store-tabs button").forEach(button => {
  button.addEventListener("click", () => {
    button.parentElement.querySelectorAll("button").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
  });
});

const buyButton = document.querySelector(".product-detail .buy");
if (buyButton) {
  buyButton.addEventListener("click", () => {
    addToCart(7);
    buyButton.classList.add("active");
    buyButton.textContent = "В корзину";
  });
}

const favoriteGrid = document.getElementById("favorite-products");
if (favoriteGrid) {
  const favoriteItems = favorites.map(id => products[id]).filter(Boolean);
  favoriteGrid.innerHTML = favoriteItems.length
    ? favoriteItems.map(p => card(p, products.indexOf(p))).join("")
    : '<p class="empty-favorites">Избранные товары отсутствуют</p>';
  updateFavoriteIcons();
}

const vacancyGrid = document.getElementById("vacancy-grid");
if (vacancyGrid) {
  vacancyGrid.innerHTML = Array.from({length:6},()=>`<article class="vacancy"><h3>Должность</h3><b>Требования</b><p>Текст про требования текст про требования текст про требования текст про требования</p><b>Обязанности</b><p>Текст про обязанности текст про обязанности текст про обязанности текст про обязанности</p><b>Условия</b><p>Текст про условия текст про условия текст про условия текст про условия</p><b>Звоните</b><p>☎ &nbsp; +7 904 271 35 90</p></article>`).join("");
}
