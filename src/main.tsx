import { createRoot } from "react-dom/client";
import { App } from "@app/App";
import "@app/styles.css";

const root = document.getElementById("root");
if (!root) {
  throw new Error("Root element #root not found");
}

// No StrictMode: legacy edition.js must boot exactly once.
createRoot(root).render(<App />);
