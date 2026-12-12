import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/pages.css";
import "./styles/photos.css";
import "./styles/extras.css";
import "./styles/overlays.css";
import "./styles/services.css";
import "./styles/finish.css";
import "./styles/smooth.css";
import "./styles/dreamz.css";
import "./styles/dreamz-home.css";
import "./styles/dreamz-pages.css";
import "./styles/mobile.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
