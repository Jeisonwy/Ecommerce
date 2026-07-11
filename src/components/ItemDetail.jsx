import { Card } from "react-bootstrap";
import ItemQuantitySelector from "./ItemQuantitySelector";

function ItemDetail({ product }) {
  return (
    <div className="container mt-5">
      <Card>
        <Card.Img
          variant="top"
          src={product.image}
          style={{ height: "300px", objectFit: "contain" }}
        />

        <Card.Body>
          <Card.Title>{product.title}</Card.Title>

          <Card.Text>{product.description}</Card.Text>

          <h4>${product.price}</h4>

          <ItemQuantitySelector product={product} />
        </Card.Body>
      </Card>
    </div>
  );
}

export default ItemDetail;
