import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

function CartWidget() {
  const { getTotalQuantity } = useContext(CartContext);

  return (
    <Link to="/cart" className="text-white text-decoration-none">
      <FontAwesomeIcon icon={faCartShopping} />

      <span> {getTotalQuantity()}</span>
    </Link>
  );
}

export default CartWidget;
