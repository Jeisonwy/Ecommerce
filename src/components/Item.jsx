import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Item({ product }) {
  return (
    <div className="col-md-3 mb-4">
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={product.image}
          style={{ height: "200px", objectFit: "contain" }}
        />

        <Card.Body>
          <Card.Title>{product.title}</Card.Title>

          <Card.Text>${product.price}</Card.Text>

          <Link to={`/product/${product.id}`} className="btn btn-primary">
            Ver más
          </Link>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Item;
