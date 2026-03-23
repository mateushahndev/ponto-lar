import "./styles/ProductOrder.css";
import axios from "axios";
import { useState } from "react";

export default function ProductOrder({product, price, quantity, id, fetchCart, onDeliveryChange, imgUrl}) {
  const [deliveryPrice, setDeliveryPrice] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);

  const deleteProduct = async () => {
    try {
      await axios.delete(`http://localhost:5000/cart/${id}`);
      fetchCart();
      onDeliveryChange(id, 0);
    } catch(e) {
      console.log(e);
    }
  };


  const today = new Date();

  const formatDeliveryDate = (daysToAdd) => {
    const future = new Date();
    future.setDate(today.getDate() + daysToAdd);
    return future.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
  };

  const handleDeliveryChange = async (daysToAdd, price) => {
    const future = new Date();
    future.setDate(new Date().getDate() + daysToAdd);
    const isoDate = future.toISOString();

    setDeliveryPrice(price);
    setSelectedDate(formatDeliveryDate(daysToAdd));
    onDeliveryChange(id, price);

    try {
      const res = await axios.put(`http://localhost:5000/cart/${id}`, {
        deliveryDate: isoDate
      });
      console.log("Item atualizado:", res.data); // debug
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };




  return (
    <div className="prod-container">
      <div className="prod-details">
        <h3>Data de Entrega: {selectedDate || formatDeliveryDate(10)}</h3>
        <div className="details">
          <img src={`/${imgUrl}.webp`} alt={product} />
          <div className="prod-desc">
            <h4>{product}</h4>
            <p>R$ {price}</p>
            <small>Unidades: {quantity}</small>
            <div className="prod-options">
              <button id="btn-del" onClick={deleteProduct}>Deletar</button>
            </div>
          </div>
        </div>
      </div>
      <div className="prod-delivery">
        <h4>Escolha uma Opção de Entrega: </h4>
        <div className="delivery-options">
          <div className="delivery-option">
            <div className="delivery-radio">
              <input
                type="radio"
                name={`delivery-${id}`}
                defaultChecked
                onChange={() => handleDeliveryChange(10, 0)}
              />
            </div>
            <div className="delivery-details">
              <p>{formatDeliveryDate(10)}</p>
              <small>Entrega Grátis!</small>
            </div>
          </div>
          <div className="delivery-option">
            <div className="delivery-radio">
              <input
                type="radio"
                name={`delivery-${id}`}
                onChange={() => handleDeliveryChange(7, 9.99)}
              />
            </div>
            <div className="delivery-details">
              <p>{formatDeliveryDate(7)}</p>
              <small>R$ 9,99</small>
            </div>
          </div>
          <div className="delivery-option">
            <div className="delivery-radio">
              <input
                type="radio"
                name={`delivery-${id}`}
                onChange={() => handleDeliveryChange(4, 19.99)}
              />
            </div>
            <div className="delivery-details">
              <p>{formatDeliveryDate(4)}</p>
              <small>R$ 19,99</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
