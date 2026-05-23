import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { applyThemeConfig } from "./config/themeConfig";

applyThemeConfig();

createRoot(document.getElementById("root")!).render(<App />);
