import { useState } from "react";
import AddItemButton from "./AddItemButton";

function ItemQuantitySelector({ product }) {
  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <>
      <div className="d-flex align-items-center gap-3 my-3">
        <button className="btn btn-secondary" onClick={decrease}>
          -
        </button>

        <span>{quantity}</span>

        <button className="btn btn-secondary" onClick={increase}>
          +
        </button>
      </div>

      <AddItemButton product={product} quantity={quantity} />
    </>
  );
}

export default ItemQuantitySelector;
