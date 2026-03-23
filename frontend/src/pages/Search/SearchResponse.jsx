import ProductCard from "../../components/ProductCard";
import '../Home/styles/Products.css';


export default function SearchResponse({productsList = [], fetchCart, cart}) {

    return (
        <div className="products-search">
            {productsList.length > 0 ? productsList.map(product => {

                return (
                    <ProductCard key={product.id} id={product.id} product={product.name} price={product.price} imgUrl={product.imgUrl} fetchCart={fetchCart} cart={cart} />
                )
            }) : <h2 className="h2">Pesquise por um produto existente</h2>}
        </div>
    )
}
