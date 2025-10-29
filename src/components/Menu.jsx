import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useEffect, useState } from "react";
import Global from "../Global";
import axios from "axios";

function Menu() {
  let navigate = useNavigate();
  const [series, setSeries] = useState([]);
  const url = Global.api;

  const loadSeries = () => {
    let request = "api/Series";

    axios.get(url + request).then((response) => {
      setSeries(response.data);
    });
  };

  useEffect(() => {
    loadSeries();
  }, []);

  return (
    <Navbar expand="lg" className="bg-primary">
      <Container>
        <Navbar.Brand className="flex items-center">
          <img src={logo} style={{ width: "80px" }} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate("/create")}>
              Nuevo personaje
            </Nav.Link>
            <Nav.Link onClick={() => navigate("/update")}>
              Modificar personaje
            </Nav.Link>
            <NavDropdown title="Series" id="basic-nav-dropdown">
              {/* <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item> */}
              {series.map((serie, index) => {
                return (
                  <NavDropdown.Item
                    key={index}
                    onClick={() => navigate(`/serie/${serie.idSerie}`)}
                  >
                    {serie.nombre}
                  </NavDropdown.Item>
                );
              })}
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Menu;
