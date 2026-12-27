import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Earlier versions kept names, emails and assessment answers here. Clear them.
try {
  localStorage.removeItem("assessmentResults");
} catch {
  // Storage can be blocked by the browser; nothing to clear then.
}

createRoot(document.getElementById("root")!).render(<App />);
