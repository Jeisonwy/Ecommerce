import { Navbar, Container, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>E-Shop</Navbar.Brand>

        <Nav className="me-auto">
          <Nav.Link as={Link} to="/">
            Inicio
          </Nav.Link>
        </Nav>

        <CartWidget />
      </Container>
    </Navbar>
  );
}

export default NavBar;
