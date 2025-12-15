
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// Bootstrap styles
import "bootstrap/dist/css/bootstrap.min.css";
// Global optional tweaks
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
