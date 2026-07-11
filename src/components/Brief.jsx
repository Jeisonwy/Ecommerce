import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Brief() {
  const { cart, removeItem } = useContext(CartContext);

  return (
    <div>
      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        cart.map((product) => (
          <div key={product.id} className="border p-3 mb-3 rounded">
            <h5>{product.title}</h5>

            <p>Precio: ${product.price}</p>

            <p>Cantidad: {product.quantity}</p>

            <p>Subtotal: ${product.price * product.quantity}</p>

            <button
              className="btn btn-danger"
              onClick={() => removeItem(product.id)}
            >
              Eliminar
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Brief;
