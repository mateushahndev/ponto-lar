const express = require('express');
const router = express.Router();

let orders = [];

// GET all orders
router.get('/', (req, res) => {
  res.json(orders);
});

// CREATE new order
router.post('/', (req, res) => {
  const { cartItems, totalPrice, orderDate } = req.body;

  // pega a menor data de entrega entre os itens do carrinho
  let estimatedDelivery = null;
  if (cartItems && cartItems.length > 0) {
    const deliveryDates = cartItems
      .map(item => item.deliveryDate)
      .filter(Boolean) // só pega os que têm deliveryDate
      .map(date => new Date(date));

    if (deliveryDates.length > 0) {
      // pega a data mais distante (ou a mais próxima, depende da regra de negócio)
      estimatedDelivery = new Date(Math.max(...deliveryDates.map(d => d.getTime())));
    }
  }

  const newOrder = {
    id: orders.length + 1,
    cartItems,
    totalPrice,
    orderDate,
    status: "Não Enviado",
    estimatedDelivery: estimatedDelivery || new Date(Date.now() + 10 * 24 * 60 * 60 * 1000) // fallback
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// UPDATE order status
router.put('/:id', (req, res) => {
  const order = orders.find(o => o.id == req.params.id);
  if (order) {
    order.status = req.body.status;
    res.json(order);
  } else {
    res.status(404).json({ message: "Order not found" });
  }
});

// TRACK order
router.get('/:id/tracking', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return res.status(404).json({ message: "Pedido não encontrado" });
  }

  // se o pedido não tiver estimatedDelivery (antigos), cria um padrão
  if (!order.estimatedDelivery) {
    order.estimatedDelivery = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  }

  res.json({
    id: order.id,
    status: order.status,
    estimatedDelivery: order.estimatedDelivery
  });
});

module.exports = router;
