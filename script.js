const products = [
  { id: 1, name: "Smartphone", price: 500, category: "electronics", image: "https://via.placeholder.com/200" },
  { id: 2, name: "Headphones", price: 120, category: "electronics", image: "https://via.placeholder.com/200" },
  { id: 3, name: "T-Shirt", price: 30, category: "fashion", image: "https://via.placeholder.com/200" },
  { id: 4, name: "Sofa", price: 700, category: "home", image: "https://via.placeholder.com/200" },
  { id: 5, name: "Shoes", price: 80, category: "fashion", image: "https://via.placeholder.com/200" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts(productList = products) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  productList.forEach(product => {
    grid.innerHTML += `
      <div class="product">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>$${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  saveCart();
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <div class="cart-item">
        ${item.name} - $${item.price}
        <button onclick="removeFromCart(${index})">X</button>
      </div>
    `;
  });

  cartCount.innerText = cart.length;
  cartTotal.innerText = total;
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("active");
}

function checkout() {
  alert("Order placed successfully!");
  cart = [];
  saveCart();
  updateCartUI();
}

function searchProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(query)
  );
  renderProducts(filtered);
}

function filterCategory(category) {
  if (category === "all") {
    renderProducts(products);
  } else {
    const filtered = products.filter(product => product.category === category);
    renderProducts(filtered);
  }
}

window.onload = function() {
  renderProducts();
  updateCartUI();
};
