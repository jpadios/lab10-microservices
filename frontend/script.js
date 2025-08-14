const PRODUCTS_URL = 'http://localhost:3000/products';
const CUSTOMERS_URL = 'http://localhost:3001/customers';

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  if (id === 'dashboard') updateStats();
  if (id === 'products') loadProducts();
  if (id === 'customers') loadCustomers();
}

function updateStats() {
  fetch(PRODUCTS_URL)
    .then(res => res.json())
    .then(data => document.getElementById('productCount').innerText = data.length);

  fetch(CUSTOMERS_URL)
    .then(res => res.json())
    .then(data => document.getElementById('customerCount').innerText = data.length);
}

function loadProducts() {
  fetch(PRODUCTS_URL)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById('productList');
      list.innerHTML = '';
      data.forEach(p => list.innerHTML += `<li>${p.name} - $${p.price}</li>`);
    });
}

function loadCustomers() {
  fetch(CUSTOMERS_URL)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById('customerList');
      list.innerHTML = '';
      data.forEach(c => list.innerHTML += `<li>${c.name} (${c.email})</li>`);
    });
}

document.getElementById('productForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('productName').value;
  const price = document.getElementById('productPrice').value;
  fetch(PRODUCTS_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({name, price})
  }).then(() => {
    e.target.reset();
    loadProducts();
    updateStats();
  });
});

document.getElementById('customerForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('customerName').value;
  const email = document.getElementById('customerEmail').value;
  fetch(CUSTOMERS_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({name, email})
  }).then(() => {
    e.target.reset();
    loadCustomers();
    updateStats();
  });
});

// Load dashboard on start
showPage('dashboard');
