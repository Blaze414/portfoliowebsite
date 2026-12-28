import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Built pages already hold their content. The dev server and the 404 page start empty.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
