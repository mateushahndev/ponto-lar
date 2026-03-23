import "./styles/OrderDetails.css"
import axios from 'axios';
import { useNavigate } from "react-router-dom";

export default function OrderDetails({prodsPrice, itens, deliveryPrice, cart, fetchCart}) {

  const date = new Date();
  const date2 = new Date();
  const day = String(date.getDate()).padStart(2, '0');
  date2.setDate(date2.getDate() + 10);

  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const monthName = meses[date.getMonth()];
  const dateString = `${day} de ${monthName}`;

  const navigate = useNavigate();

  const total = prodsPrice + deliveryPrice;

  const enrichedCart = cart.map(item => ({ ...item, deliveryDate: item.deliveryDate || date2}));

  const placeOrder =  async () => {

    if(total > 0) {
      try {
  
        const d = await axios.post('http://localhost:5000/orders', {
  
          cartItems: enrichedCart,
          totalPrice: total,
          orderDate: dateString
        })
        await axios.delete('http://localhost:5000/cart/');
        await fetchCart();
        await navigate('/pedidos');    
      } catch(e) {
  
        console.log(e);
      }
    }
  }

  return (
    <div className="order-container">
      <h3>Resumo de pagamento</h3>
      <div className="payment-details">
        <div className="items">
          <p>Itens ({itens}): </p>
          <p>R$ {prodsPrice.toFixed(2).replace('.', ',')}</p>
        </div>
        <div className="delivery-price">
          <p>Taxa de Entrega: </p>
          <p>R$ {deliveryPrice.toFixed(2).replace('.', ',')}</p>
        </div>
        <hr />
        <div className="total">
          <p>Total: </p>
          <p>R$ {total.toFixed(2).replace('.', ',')}</p>
        </div>
        <div className="order-btn">
          <button onClick={placeOrder}>Fazer Pedido</button>
        </div>
      </div>
    </div>
  )
}
