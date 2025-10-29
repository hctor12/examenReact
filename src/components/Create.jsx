import React, { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import Global from "../Global";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const nombre = useRef();
  const imagen = useRef();
  const selectSerie = useRef();
  const url = Global.api;
  const [series, setSeries] = useState([]);
  const navigate = useNavigate();

  const createPersonaje = (e) => {
    e.preventDefault();
    let request = "api/Personajes";
    let idSerie = parseInt(selectSerie.current.value);
    let personaje = {
      idPersonaje: 0,
      nombre: nombre.current.value,
      imagen: imagen.current.value,
      idSerie: idSerie,
    };
    console.log(personaje);
    axios.post(url + request, personaje).then(() => {
      navigate(`/personajes/${idSerie}`);
    });
  };

  const getSeries = () => {
    let request = "api/Series";

    axios.get(url + request).then((response) => {
      setSeries(response.data);
    });
  };

  useEffect(() => {
    getSeries();
  }, []);

  return (
    <Container className="mt-3">
      <h1>Crear Personaje</h1>
      <hr className="border border-primary opacity-100" />
      <form>
        <label>Nombre</label>
        <input type="text" className="form-control" ref={nombre} />
        <label className="mt-2">Imagen</label>
        <input type="text" className="form-control" ref={imagen} />
        <label className="mt-2">Serie</label>
        <select className="form-control" ref={selectSerie}>
          {series.map((serie, index) => {
            return (
              <option key={index} value={serie.idSerie}>
                {serie.nombre}
              </option>
            );
          })}
        </select>
        <button
          onClick={createPersonaje}
          className="btn btn-success mt-3 w-100"
        >
          Crear personaje
        </button>
      </form>
    </Container>
  );
};

export default Create;
