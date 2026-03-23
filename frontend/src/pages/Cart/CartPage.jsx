import Header from "../../components/Header";
import NewOrder from "./NewOrder";

export default function CartPage({cart, fetchCart, setSearchResults})  {


    return (
        <>
        <Header searchResponse={setSearchResults} />
        <NewOrder cart={cart} fetchCart={fetchCart} />
        </>
    )
}