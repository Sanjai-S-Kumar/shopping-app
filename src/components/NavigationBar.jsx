import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { FaHeart, FaShoppingBag } from "react-icons/fa";

function NavigationBar({ onAddClick }) {
  const location = useLocation();

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 fw-bold text-white">
          <FaShoppingBag className="text-warning" size={24} />
          ShopCenter
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" active={location.pathname === "/"}>
              Products
            </Nav.Link>
            <Nav.Link as={Link} to="/liked" active={location.pathname === "/liked"} className="d-flex align-items-center gap-1">
              <FaHeart className="text-danger" /> Liked
            </Nav.Link>
          </Nav>
          <Nav>
            <Button variant="warning" className="fw-semibold shadow-sm" onClick={onAddClick}>
              + Add Product
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
