const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let customers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com' }
];

// Get all customers
app.get('/customers', (req, res) => {
  res.json(customers);
});

// Add a customer
app.post('/customers', (req, res) => {
  const newCustomer = { 
    id: customers.length ? customers[customers.length - 1].id + 1 : 1, 
    name: req.body.name, 
    email: req.body.email 
  };
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

// Delete a customer
app.delete('/customers/:id', (req, res) => {
  customers = customers.filter(c => c.id !== parseInt(req.params.id));
  res.status(204).end();
});

app.listen(3001, () => console.log('Customers service running on port 3001'));
