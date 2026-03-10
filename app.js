// Register Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
    .then(() => console.log("Service Worker Registered"));
}

// Simple Cart Logic
let cart = JSON.parse(localStorage.getItem('bloom_cart')) || [];

function addToCart(product, price) {
  cart.push({ product, price });
  localStorage.setItem('bloom_cart', JSON.stringify(cart));
  alert(`${product} added to bouquet!`);
}

function displayCart() {
  const cartContainer = document.getElementById('cart-items');
  if (!cartContainer) return;
  
  cartContainer.innerHTML = cart.length === 0 ? '<p>Your cart is empty.</p>' : 
    cart.map((item, index) => `<li>${item.product} - $${item.price}</li>`).join('');
}

document.addEventListener('DOMContentLoaded', displayCart);