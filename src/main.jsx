// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// React Router を使うためのいろいろなもの
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./Routes.jsx"; // Routes.jsxを参照

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>,
);
