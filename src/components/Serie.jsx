import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import Global from "../Global";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Serie = (props) => {
  const [serie, setSerie] = useState(null);
  const url = Global.api;
  let navigate = useNavigate();

  const loadSerie = () => {
    let request = "api/Series/" + parseInt(props.idserie);
    axios.get(url + request).then((response) => {
      setSerie(response.data);
    });
  };

  useEffect(() => {
    loadSerie();
  }, [props.idserie]);

  return (
    <Container className="mt-3">
      <hr className="border border-primary opacity-100" />
      {serie != null && (
        <div className="mt-4 card">
          <img
            src={serie.imagen}
            alt="imgSerie"
            id="imgSerie"
            className="card-img-top"
            style={{ height: "250px", width: "250px", display: "block" }}
          />
          <div className="m-3">
            <h5>{serie.nombre}</h5>
            <p>IMDB: {serie.puntuacion}</p>
            <a
              onClick={() => navigate(`/personajes/${serie.idSerie}`)}
              className="btn btn-primary w-100"
            >
              Personajes
            </a>
          </div>
        </div>
      )}
    </Container>
  );
};

export default Serie;
