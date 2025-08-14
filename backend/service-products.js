const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', price: 1200 },
  { id: 2, name: 'Headphones', price: 80 }
];

// Get all products
app.get('/products', (req, res) => {
  res.json(products);
});

// Add a product
app.post('/products', (req, res) => {
  const newProduct = { 
    id: products.length ? products[products.length - 1].id + 1 : 1, 
    name: req.body.name, 
    price: req.body.price 
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Delete a product
app.delete('/products/:id', (req, res) => {
  products = products.filter(p => p.id !== parseInt(req.params.id));
  res.status(204).end();
});

app.listen(3000, () => console.log('Products service running on port 3000'));
