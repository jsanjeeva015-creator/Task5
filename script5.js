// Product Data
const products = [
  {id: 1, name: "phone", price: 10000, img: "https://tse3.mm.bing.net/th/id/OIP.anQtC6gbXw9_DsRfPu_x2QHaH6?pid=Api&P=0&h=180"},
  { id: 2, name: "Television", price: 100000, img: "https://tse2.mm.bing.net/th/id/OIP.S_jVrYBnmy2DbUpiuU7o3gHaE8?pid=Api&P=0&h=180 "},
  { id: 3, name: "Refridgerator", price: 45000, img: "https://tse1.mm.bing.net/th/id/OIP.35pL5y7-S6CTgdHZaFg8_wHaD4?pid=Api&P=0&h=180" },
  { id: 4, name: "Laptop", price: 50000, img: "https://th.bing.com/th?q=Dell+XPS+13+Laptop&w=120&h=120&c=1&rs=1&qlt=90&cb=1&dpr=1.3&pid=InlineBlock&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247" }
];

let cart = [];

// Load products dynamically
const productList = document.getElementById("product-list");
if (productList) {
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}" loading="lazy">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// Update cart
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `<li>${item.name} - $${item.price} 
      <button onclick="removeFromCart(${index})">Remove</button></li>`;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = Total,'$${total}';
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Checkout
const checkoutBtn = document.getElementById("checkout-btn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
    } else {
      alert("Checkout successful! Thank you for shopping.");
      cart = [];
      updateCart();
    }
  });
}