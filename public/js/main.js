function getCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.forEach(item => {
    if (!item.qty) item.qty = 1;
  });
  return cart;
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product, btn) {
  let cart = getCart();
  let existing = cart.find(p => p.id === product.id);

  if (existing) existing.qty += 1;
  else {
    product.qty = 1;
    cart.push(product);
  }

  saveCart(cart);
  showToast("Added to cart 🛒");

  if (btn) {
    btn.innerText = "✔ Added";
    btn.style.background = "green";

    setTimeout(() => {
      btn.innerText = "Add to Cart";
      btn.style.background = "#6c63ff";
    }, 1000);
  }
}

function updateCartCount() {
  let cart = getCart();

  let count = cart.reduce((acc, item) => acc + (item.qty || 1), 0);

  let el = document.getElementById("cart-count");

  if (el) {
    if (count > 0) {
      el.style.display = "inline";
      el.innerText = `(${count})`;
    } else {
      el.style.display = "none";
    }
  }
}

function loadCart() {
  let cart = getCart();
  let container = document.getElementById("cart-items");
  let total = 0;

  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:50px;">
        <h2>🛒 Your cart is empty</h2>
        <p>Looks like you haven’t added anything yet.</p>
        <a href="/products" class="btn">Shop Now</a>
      </div>
    `;
    document.getElementById("total").innerText = 0;
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.qty;

   container.innerHTML += `
  <div class="cart-item">

    <div class="cart-left">
      <img src="${item.image}" alt="">
    </div>

    <div class="cart-middle">
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>

      <div class="qty-control">
        <button onclick="changeQty(${index}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${index}, 1)">+</button>
      </div>
    </div>

    <div class="cart-right">
      <button class="btn remove-btn" onclick="removeItem(${index})">
        Remove
      </button>
    </div>

  </div>
`;
  });

  document.getElementById("total").innerText = total;
}

function changeQty(index, change) {
  let cart = getCart();
  cart[index].qty += change;

  if (cart[index].qty <= 0) cart.splice(index, 1);

  saveCart(cart);
  loadCart();
}

function removeItem(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  loadCart();
}

function login() {
  let user = document.getElementById("username").value;
  if (!user) return alert("Enter username");

  localStorage.setItem("user", user);
  window.location.href = "/";
}

function logout() {
  localStorage.removeItem("user");
  location.reload();
}

function loadUser() {
  let user = localStorage.getItem("user");

  const userEl = document.getElementById("user");
  const loginBtn = document.getElementById("login-btn");
  const logoutBtn = document.getElementById("logout-btn");

if (user && userEl && loginBtn && logoutBtn) {
  userEl.innerText = user;
  loginBtn.style.display = "none";
  logoutBtn.style.display = "inline";
}
}

function showToast(msg) {
  let t = document.createElement("div");
  t.innerText = msg;
  t.className = "toast";
  document.body.appendChild(t);

  setTimeout(() => t.remove(), 1500);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  loadCart();
  loadUser();
});