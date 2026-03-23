import Header from "../../components/Header";
import SearchResponse from "./SearchResponse";

export default function SearchPage({fetchCart, cart, productsList = [], setSearchResults}) {

  return (
    <>
      <Header searchResponse={setSearchResults} />
      <SearchResponse productsList={productsList} fetchCart={fetchCart} cart={cart} />
    </>
  )
}
