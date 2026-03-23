import OrderDetails from "./OrderDetails";
import ProductOrder from "./ProductOrder";
import "./styles/NewOrder.css";
import { useEffect, useState } from "react";

export default function NewOrder({cart, fetchCart}) {
  const [priceProds, setPriceProds] = useState(0);
  const [deliveryPrices, setDeliveryPrices] = useState({});

  useEffect(() => {
    priceItems();
  }, [cart]);

  const priceItems = () => {
    const price = cart.reduce((value, newValue) => {
      return Number(value) + Number(newValue.price) * Number(newValue.quantity);
    }, 0);
    setPriceProds(price);
  };

  const handleDeliveryChange = (id, price) => {
    setDeliveryPrices(prev => ({ ...prev, [id]: price }));
  };

  const totalDelivery = Object.values(deliveryPrices).reduce((sum, val) => sum + val, 0);

  return (
    <section className="new-order">
      <h2>Revise Seu Carrinho</h2>
        <div className="new-order-container">
          <div className="products-cart">
            {cart.map(product => (
              <ProductOrder
                key={product.productId}
                product={product.name}
                price={product.price}
                id={product.productId}
                quantity={product.quantity}
                imgUrl={product.imgUrl}
                fetchCart={fetchCart}
                onDeliveryChange={handleDeliveryChange}
              />
            ))}
          </div>
          <div className="order">
            <OrderDetails prodsPrice={priceProds} itens={cart.length} deliveryPrice={totalDelivery} cart={cart} fetchCart={fetchCart} />
          </div>
      </div>
    </section>
  )
}
