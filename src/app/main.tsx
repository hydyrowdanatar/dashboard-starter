import { createRoot } from "react-dom/client";
import { Providers } from "./providers/index.tsx";
import "./styles/index.css";
import "./styles/variables.css";
import { StrictMode } from "react";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Providers />
  </StrictMode>
);
