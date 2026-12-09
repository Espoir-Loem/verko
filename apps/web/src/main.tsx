// CRC: crc-App.md | R24, R25, R29
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

// CRC: crc-App.md | R24, R25, R29

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Missing #root");

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
