// The Owl Library - working cart, saved in the browser with localStorage.
// No backend yet: each visitor's cart lives on their own device.

const CART_KEY = "owl-library-cart";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function updateCount() {
  const count = loadCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = count;
  });
}

function addToCart(title, author, price) {
  const cart = loadCart();
  const existing = cart.find((item) => item.title === title);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ title, author, price: Number(price), qty: 1 });
  }
  saveCart(cart);
  updateCount();
}

function removeFromCart(title) {
  saveCart(loadCart().filter((item) => item.title !== title));
  updateCount();
  renderCart();
}

function renderCart() {
  const box = document.querySelector("[data-cart-items]");
  if (!box) return; // not the cart page

  const cart = loadCart();
  if (cart.length === 0) {
    box.innerHTML =
      '<div class="empty-cart"><p>Your cart is empty.</p>' +
      '<p style="margin-top:15px"><a class="btn" href="products.html">Browse books</a></p></div>';
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const rows = cart
    .map(
      (item) =>
        "<tr><td>" + item.title + "</td><td>" + item.author + "</td>" +
        "<td>" + item.qty + "</td><td>" + item.price * item.qty + " EGP</td>" +
        '<td><button class="remove-btn" type="button" data-remove="' +
        item.title + '">Remove</button></td></tr>'
    )
    .join("");

  box.innerHTML =
    "<table><tr><th>Book</th><th>Author</th><th>Qty</th><th>Price</th><th></th></tr>" +
    rows +
    '<tr><td class="total" colspan="3">Total</td><td><strong>' +
    total + " EGP</strong></td><td></td></tr></table>";

  box.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => removeFromCart(btn.dataset.remove));
  });
}

document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
  btn.addEventListener("click", () => {
    addToCart(btn.dataset.title, btn.dataset.author, btn.dataset.price);
    const original = btn.textContent;
    btn.textContent = "Added ✓";
    setTimeout(() => { btn.textContent = original; }, 1200);
  });
});

updateCount();
renderCart();
