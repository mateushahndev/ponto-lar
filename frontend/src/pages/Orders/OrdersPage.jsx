import Header from "../../components/Header";
import './styles/OrdersPage.css';
import OrderCard from "./OrderCard";
import axios from 'axios';
import { useEffect, useState } from "react";

export default function OrdersPage({fetchCart, cart, setSearchResults})  {
    const [orders, setOrders] = useState([]);

    useEffect(() => {

        axios.get('http://localhost:5000/orders/').then(res => {

            setOrders(res.data);
        }).catch(e => {

            console.log(e);
        })
    }, []);

    return (
        <>
        <Header searchResponse={setSearchResults} />
        <section className="orders">
            <div className="orders-container">
                <h2>Seus Pedidos</h2>
                <div className="orders">
                    {
                        orders.map(order => {

                            return (
                                <OrderCard totalPrice={order.totalPrice} id={order.id} items={order.cartItems} orderDate={order.orderDate} fetchCart={fetchCart} cart={cart} />
                            )
                        })
                    }
                </div>
            </div>
        </section>
        </>
    )
}