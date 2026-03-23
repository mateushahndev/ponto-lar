import './styles/OrderCard.css';
import OrderProd from './OrderProd';

export default function OrderCard({totalPrice, id, items, orderDate, fetchCart,cart}) {

  return (
    <div className="order-card">
      <div className="order-header">
        <div className="order-date">
          <p>Data do Pedido: </p>
          <small>{orderDate}</small>
        </div>
        <div className="order-price">
          <p>Total: </p>
          <small>R$ {totalPrice.toFixed(2).replace('.', ',')}</small>
        </div>
        <div className="order-id">
          <p>ID do Pedido: </p>
          <small>{id}</small>
        </div>
      </div>
      <hr />
      <div className='order-prods-container'>
        {items.map(item => (
            <OrderProd
            key={item.productId}
            id={item.productId}
            name={item.name}
            price={item.price}
            quantity={item.quantity}
            imgUrl={item.imgUrl}
            deliveryDate={item.deliveryDate}
            fetchCart={fetchCart}
            cart={cart}
            orderId={id}
            />
        ))}
      </div>
    </div>
  )
}
