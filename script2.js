// script.js

// Get all cart buttons
const cartButtons = document.querySelectorAll('.bx-cart');

// Add click event listener to each cart button
cartButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const productCard = btn.closest('.pro');
    const imageSrc = productCard.querySelector('img').src;
    const title = productCard.querySelector('h5').innerText;
    const price = productCard.querySelector('h4').innerText.replace('$', '');

    addToCart({ imageSrc, title, price });
    alert(`${title} added to cart!`);
  });
});

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  const existingProductIndex = cart.findIndex(item => item.title === product.title);

  if (existingProductIndex > -1) {
    cart[existingProductIndex].quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
}

// For the cart.html page:
function loadCartItems() {
  const cartTable = document.querySelector('#cart-table-body');
  if (!cartTable) return;

  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  cartTable.innerHTML = '';
  cart.forEach(item => {
    const subtotal = (item.quantity * parseFloat(item.price)).toFixed(2);

    const row = document.createElement('tr');
    row.innerHTML = `
      <td><i class='bx bxs-circle' style='color:blue'></i></td>
      <td><img src="${item.imageSrc}" alt="${item.title}" width="50"></td>
      <td>${item.title}</td>
      <td>$${item.price}</td>
      <td><input type="number" value="${item.quantity}" min="1" onchange="updateQuantity('${item.title}', this.value)"></td>
      <td>$${subtotal}</td>
    `;

    cartTable.appendChild(row);
  });
}

function updateQuantity(title, quantity) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const productIndex = cart.findIndex(item => item.title === title);
  if (productIndex > -1) {
    cart[productIndex].quantity = parseInt(quantity);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
  }
}

// Call loadCartItems on cart.html load
if (window.location.pathname.includes('cart.html')) {
  document.addEventListener('DOMContentLoaded', loadCartItems);
}
