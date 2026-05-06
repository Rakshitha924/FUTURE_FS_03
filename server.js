const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const menu = [
  { id: 1, name: 'Cappuccino', price: '₹120' },
  { id: 2, name: 'Latte', price: '₹150' },
  { id: 3, name: 'Espresso', price: '₹100' },
  { id: 4, name: 'Cold Coffee', price: '₹130' }
];

app.get('/menu', (req, res) => {
  res.json(menu);
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});