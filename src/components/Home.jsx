import React from "react";
import { Container } from "react-bootstrap";
import imgHome from "../assets/imgHome.png";

const Home = () => {
  return (
    <Container className="mt-3">
      <img src={imgHome} />
    </Container>
  );
};

export default Home;
