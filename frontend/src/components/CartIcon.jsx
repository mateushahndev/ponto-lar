import { FaShoppingCart } from "react-icons/fa";

const CartIcon = ({ itemCount }) => (
  <div style={{ position: "relative", display: "inline-block" }}>
    <FaShoppingCart size={25} />
    {itemCount > 0 && (
      <span
        style={{
          position: "absolute",
          top: -10,
          right: -10,
          background: "red",
          color: "white",
          borderRadius: "50%",
          padding: "2px 6px",
          fontSize: "12px",
          fontWeight: "bold"
        }}
      >
        {itemCount}
      </span>
    )}
  </div>
);

export default CartIcon;