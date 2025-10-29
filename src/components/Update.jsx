import React, { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import Global from "../Global";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Update = () => {
  const selectSerie = useRef();
  const selectPersonaje = useRef();
  const url = Global.api;
  const [series, setSeries] = useState([]);
  const [personajes, setPersonajes] = useState([]);
  const navigate = useNavigate();

  const getSeries = () => {
    let request = "api/Series";

    axios.get(url + request).then((response) => {
      setSeries(response.data);
    });
  };

  const getPersonajes = () => {
    let requestPersonajes = "api/Personajes";
    axios.get(url + requestPersonajes).then((response) => {
      setPersonajes(response.data);
    });
  };

  const updatePersonaje = (e) => {
    e.preventDefault();
    let idSerie = parseInt(selectSerie.current.value);
    let idPersonaje = parseInt(selectPersonaje.current.value);
    let request = `/api/Personajes/${idPersonaje}/${idSerie}`;
    axios.put(url + request).then(() => {
      navigate(`/personajes/${idSerie}`);
    });
  };

  useEffect(() => {
    getSeries();
    getPersonajes();
  }, []);

  return (
    <Container className="mt-3">
      <h1>Modificar Personaje</h1>
      <hr className="border border-primary opacity-100" />
      <form>
        <label>Serie</label>
        <select className="form-control" ref={selectSerie}>
          {series.map((serie, index) => {
            return (
              <option key={index} value={serie.idSerie}>
                {serie.nombre}
              </option>
            );
          })}
        </select>
        <label className="mt-2">Personaje</label>
        <select className="form-control" ref={selectPersonaje}>
          {personajes.map((personaje, index) => {
            return (
              <option key={index} value={personaje.idPersonaje}>
                {personaje.nombre}
              </option>
            );
          })}
        </select>
        <button
          onClick={updatePersonaje}
          className="btn btn-success mt-3 w-100"
        >
          Modificar personaje
        </button>
      </form>
    </Container>
  );
};

export default Update;
