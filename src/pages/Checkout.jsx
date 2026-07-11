import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Brief from "../components/Brief";

function Checkout() {
  const { getTotal } = useContext(CartContext);

  return (
    <div className="container mt-4">
      <h2>Resumen de Compra</h2>

      <Brief />

      <hr />

      <h3>Total: ${getTotal()}</h3>

      <button className="btn btn-success">Finalizar Compra</button>
    </div>
  );
}
//viva venezuela
export default Checkout;
