import React from "react";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import Home from "./Home";
import Menu from "./Menu";
import Create from "./Create";
import Update from "./Update";
import Serie from "./Serie";
import Personajes from "./Personajes";

const Router = () => {
  const DetalleSerie = () => {
    let { idserie } = useParams();
    return <Serie idserie={idserie} />;
  };

  const DetallePersonajes = () => {
    let { idserie } = useParams();
    return <Personajes idserie={idserie} />;
  };

  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/update" element={<Update />} />
        <Route path="/serie/:idserie" element={<DetalleSerie />} />
        <Route path="/personajes/:idserie" element={<DetallePersonajes />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
