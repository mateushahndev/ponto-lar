import ProductCard from "../../components/ProductCard";
import axios from "axios";
import { useState, useEffect } from "react";
import './styles/Products.css'

export default function Products({cart, fetchCart}) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/products').then(res => {

            setProducts(res.data);
        }).catch(e => {

            console.log(e);
        })
    }, [])

    return (
        <section className="products">
            {products.map(product => {

                return (
                    <ProductCard key={product.id} product={product.name} price={product.price} id={product.id} cart={cart} fetchCart={fetchCart} imgUrl={product.imgUrl} />
                )
            })}
        </section>
    )
}