import Header from "../../components/Header";
import Products from "./Products";

export default function HomePage({cart, fetchCart, setSearchResults})  {

    return (
        <>
        <Header searchResponse={setSearchResults} />
        <Products cart={cart} fetchCart={fetchCart} />
        </>
    )
}