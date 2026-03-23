import './styles/ProductCard.css';
import { useState } from 'react';
import axios from "axios";
import { toast } from 'react-toastify';

export default function ProductCard({cart, product, price, id, fetchCart, imgUrl}) {
    const [selectOption, setSelectOption] = useState("1");

    const handleChange = (e) => {
        
        setSelectOption(e.target.value);
    };
    
    const handleClick = async () => {

        let found = false;
        for (let i = 0; i < cart.length; i++) {
            if (cart[i].productId === id) {
            found = true;
            try {
                await axios.put(`http://localhost:5000/cart/${id}`, {
                quantity: Number(cart[i].quantity) + Number(selectOption)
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
                name: product,
                price: price,
                quantity: selectOption,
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
        <div className="product">
            <div className="product-img">
                <img src={`/${imgUrl}.webp`} alt={product} />
            </div>
            <div className="product-infos">
                <p id='name'>{product}</p>
                <p id='price'>R$ {price.toFixed(2).replace('.', ',')}</p>
                <select onChange={handleChange} name="units" id="units" value={selectOption}>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                </select>
            </div>
            <div className="product-btn">
                <button onClick={handleClick} type="button">Add ao Carrinho</button>
            </div>
        </div>
    )
}