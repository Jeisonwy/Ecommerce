import { useEffect, useState } from "react";
import ItemList from "./ItemList";

function ItemListContainer({ greeting }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>{greeting}</h2>

      <ItemList products={products} />
    </div>
  );
}

export default ItemListContainer;
