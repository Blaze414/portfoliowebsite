import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

if (typeof window !== "undefined") {
  console.log(
    "%c+ AZY.01 %c— you opened the schematic\n%cLooking for something? github.com/Blaze414 · yusufalzadid@gmail.com",
    "color:#ff5a14;font-family:monospace;font-weight:bold;font-size:13px",
    "color:#8899a6;font-family:monospace;font-size:13px",
    "color:#8899a6;font-family:monospace;font-size:11px"
  );
}

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Built pages already hold their content. The dev server and the 404 page start empty.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
