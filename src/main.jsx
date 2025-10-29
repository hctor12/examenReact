import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Router from "./components/Router.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById("root")).render(
  <>
    <Router />
  </>
);
