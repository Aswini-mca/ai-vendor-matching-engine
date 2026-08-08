import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import { Link } from "react-router-dom";

function NavbarComponent() {
  return (
    <Navbar bg="primary" variant="dark" expand="lg">

      <Container>

        <Navbar.Brand as={Link} to="/">
          Vendor Matching Engine
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>

          <Nav className="ms-auto">

            <Nav.Link
              as={Link}
              to="/"
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/create-requirement"
            >
              New Requirement
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/admin"
            >
              Admin
            </Nav.Link>

          </Nav>

        </Navbar.Collapse>

      </Container>

    </Navbar>
  );
}

export default NavbarComponent;