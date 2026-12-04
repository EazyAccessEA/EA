import { createRoot } from "react-dom/client";
import App, { WIDE } from "./App.jsx";
import "./app.css";

const root = createRoot(document.getElementById("colour-checker"));
const draw = () => root.render(<App />);
WIDE.onchange = draw; // the shop has a phone and a desktop layout
draw();
