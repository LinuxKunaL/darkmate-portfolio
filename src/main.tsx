import "./styles/index.css";
import AppV2 from "./App.tsx";
import AppV3 from "./v3/App.tsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const version = "v3";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {version === "v3" ? <AppV3 /> : <AppV2 />}
  </StrictMode>,
);
