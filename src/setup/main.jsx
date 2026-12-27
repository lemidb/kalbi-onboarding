import React from "react";
import { createRoot } from "react-dom/client";
import SetupApp from "./SetupApp.jsx";
import "../styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SetupApp />
  </React.StrictMode>
);
