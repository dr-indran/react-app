import { Navbar, Nav, Container } from "react-bootstrap";

function TopMenu({ setSelectedMenu }) {
  const menus = ["Home", "Profile", "Settings"];

  return (
    <Navbar bg="light" variant="dark" color="black">
      <Container>
        <Navbar.Brand>My App</Navbar.Brand>
        <Nav className="me-auto">
          {menus.map((menu) => (
            <Nav.Link
              key={menu}
              onClick={() => setSelectedMenu(menu)}
              style={{ cursor: "pointer" }}
            >
              {menu}
            </Nav.Link>
          ))}
        </Nav>
      </Container>
    </Navbar>
  );
}

export default TopMenu;
