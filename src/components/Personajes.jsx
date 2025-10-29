import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Global from "../Global";
import axios from "axios";

const Personajes = (props) => {
  let navigate = useNavigate();
  const url = Global.api;
  const [personajes, setPersonajes] = useState([]);

  const loadPersonajes = () => {
    let request = "api/Series/PersonajesSerie/" + parseInt(props.idserie);
    axios.get(url + request).then((response) => {
      setPersonajes(response.data);
    });
  };

  useEffect(() => {
    loadPersonajes();
  }, []);

  return (
    <Container className="mt-3">
      <h1>Personajes de {props.idserie}</h1>
      <hr className="border border-primary opacity-100" />
      <a
        className="btn btn-danger w-100"
        onClick={() => navigate(`/serie/${props.idserie}`)}
      >
        Volver a serie
      </a>
      <table className="table mt-3">
        <thead className="border-primary" style={{ fontWeight: "bold" }}>
          <tr>
            <td>Personaje</td>
            <td>Imagen</td>
          </tr>
        </thead>
        <tbody>
          {personajes.map((personaje, index) => {
            return (
              <tr key={index}>
                <td>{personaje.nombre}</td>
                <td>
                  <img
                    src={personaje.imagen}
                    alt="imgPersonaje"
                    style={{ width: "150px", height: "150px" }}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Container>
  );
};

export default Personajes;
