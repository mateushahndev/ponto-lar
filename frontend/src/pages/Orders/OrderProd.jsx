import CartIcon from "../../components/CartIcon";
import axios from 'axios';
import { Link } from "react-router-dom";
import './styles/OrderProd.css';
import { toast } from 'react-toastify';

export default function OrderProd({id, name, quantity, price, imgUrl, deliveryDate,fetchCart, cart, orderId}) {

  const addToCart = async () => {

    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].productId === id) {
        found = true;
        try {
            await axios.put(`http://localhost:5000/cart/${id}`, {
            quantity: Number(cart[i].quantity) + Number(quantity)
            });
            await fetchCart();
            toast.success("Produto adicionado ao carrinho!");
        } catch (err) {
            toast.error("Erro ao adicionar produto");
            console.log(err);
        }
        }
    }

    if (!found) {
        try {
        await axios.post('http://localhost:5000/cart', {
            productId: id,
            name: name,
            price: price,
            quantity: quantity,
            imgUrl: imgUrl
        });
        await fetchCart();
        toast.success("Produto adicionado ao carrinho!");
        } catch (err) {
            toast.error("Erro ao adicionar produto");
            console.log(err);
        }
    }
  }
    
  return (
    <div className="order-details">
      <div className="order-img">
        <img src={`/${imgUrl}.webp`} alt={name} />
      </div>
      <div className="order-prod">
        <h3>{name}</h3>
        <p>Chega até: {deliveryDate 
          ? new Date(deliveryDate).toLocaleDateString("pt-BR", { day: "numeric", month: "long" }) 
          : "Data não definida"}
        </p>

        <small>Unidades: {quantity}</small>
        <div className="order-button">
          <button type="button" onClick={addToCart}><CartIcon /><p>Add ao Carrinho</p></button>
        </div>
      </div>
      <div className="track-btn">
        <Link to={`/rastreamento/${orderId}`}>
          <button type="button">Rastrear Pedido</button> 
        </Link>
      </div>
    </div>
  )
}
