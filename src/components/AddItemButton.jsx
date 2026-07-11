import { useContext } from "react";
import { Button } from "react-bootstrap";
import { CartContext } from "../context/CartContext";

function AddItemButton({ product, quantity }) {
  const { addItem } = useContext(CartContext);

  return (
    <Button variant="success" onClick={() => addItem(product, quantity)}>
      Agregar al carrito
    </Button>
  );
}

export default AddItemButton;
