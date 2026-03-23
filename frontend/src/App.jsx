import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home/HomePage";
import CartPage from "./pages/Cart/CartPage";
import OrdersPage from "./pages/Orders/OrdersPage";
import axios from 'axios';
import { useState, useEffect } from "react";
import SearchPage from "./pages/Search/SearchPage";
import TrackOrderPage from "./pages/Tracking/TrackOrderPage";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [cart, setCart] = useState([]);
  const [searchResults, setSearchResults] = useState([])

  const fetchCart = async () => {
    try {
      const res = await axios.get('http://localhost:5000/cart');
      setCart(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} fetchCart={fetchCart} setSearchResults={setSearchResults} />} />
        <Route path="/checkout" element={<CartPage cart={cart} fetchCart={fetchCart} setSearchResults={setSearchResults} />} />
        <Route path="/pedidos" element={<OrdersPage fetchCart={fetchCart} cart={cart} setSearchResults={setSearchResults} />} />
        <Route path="/pesquisa" element={<SearchPage fetchCart={fetchCart} cart={cart} productsList={searchResults} setSearchResults={setSearchResults} />} />
        <Route path="/rastreamento/:id" element={<TrackOrderPage />} />
      </Routes>
      <ToastContainer position="bottom-left" autoClose={3000} />
    </>
  )
}

export default App;
