import { Link, useNavigate } from "react-router-dom";
import CartIcon from "./CartIcon";
import './styles/Header.css';
import axios from "axios";
import { useEffect, useState } from "react";

export default function Header({searchResponse})  {
    const [cartProds, setCartProds] = useState([]);
    const [prodsList, setProdsList] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);

    const navigate = useNavigate();
    
    useEffect(() => {
        axios.get('http://localhost:5000/cart')
          .then(res => setCartProds(res.data))
          .catch(e => console.log(e));
    }, [cartProds]);

    useEffect(() => {
        axios.get('http://localhost:5000/products')
          .then(res => setProdsList(res.data))
          .catch(e => console.log(e));
    }, []);

    const handleChange = (e) => setInputValue(e.target.value);

    const searchProds = () => {
        const productsSearch = prodsList.filter(prod => 
            prod.name.toLowerCase().includes(inputValue.toLowerCase())
        );
        searchResponse(productsSearch);
        navigate('/pesquisa');
        setMenuOpen(false);
    };

    return (
        <header>
            <div className="logotipo">
                <h1>PONTO <span>LAR</span></h1>
            </div>
            <div className="search desktop-search">
                <input type="text" placeholder="Pesquise um Produto..." 
                       onChange={handleChange} value={inputValue}
                       onKeyDown={(e) => e.key === "Enter" && searchProds()} />
                <button type="button" onClick={searchProds}>Pesquisar</button>
            </div>
            <nav className="desktop-nav">
                <Link className="link" to="/">Home</Link>
                <Link className="link" to="/pedidos">Pedidos</Link>
                <div className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <div className="cart-nav">
                    <Link to="/checkout"><CartIcon itemCount={cartProds.length} /></Link>
                </div>
            </nav>
            {menuOpen && (
            <div className="mobile-menu-expanded">
                <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                <Link to="/pedidos" onClick={() => setMenuOpen(false)}>Pedidos</Link>
                <div className="search mobile-search">
                <input type="text" placeholder="Pesquise um Produto..." 
                        onChange={handleChange} value={inputValue}
                        onKeyDown={(e) => e.key === "Enter" && searchProds()} />
                <button type="button" onClick={searchProds}>Pesquisar</button>
                </div>
            </div>
            )}

        </header>
    )
}
