const express = require('express');
const router = express.Router();

let cart = [];

// GET cart
router.get('/', (req, res) => {
  res.json(cart); // cada item precisa ter deliveryDate se foi definido
});

// ADD product to cart
router.post('/', (req, res) => {
  const { productId, quantity, name, price, imgUrl, deliveryDate } = req.body;
  const item = { productId, quantity, name, price, imgUrl, deliveryDate };
  cart.push(item);
  res.status(201).json(item);
});

// UPDATE quantity ou data de entrega
router.put('/:productId', (req, res) => {
  const { quantity, deliveryDate } = req.body;
  const item = cart.find(c => c.productId == req.params.productId);
  if (item) {
    if (quantity !== undefined) item.quantity = quantity;
    if (deliveryDate !== undefined) item.deliveryDate = deliveryDate;
    res.json(item);
  } else {
    res.status(404).json({ message: "Item not found in cart" });
  }
});


// REMOVE product from cart
router.delete('/:productId', (req, res) => {
  cart = cart.filter(c => c.productId != req.params.productId);
  res.json({ message: "Item removed from cart" });
});

// REMOVE ALL products from cart
router.delete('/', (req, res) => {
  cart = [];
  res.json({ message: "All items removed from cart" });
});

module.exports = router;
