import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./../index.css";
import App from "./common/App.tsx";
import { addChangeHandler, getPresent } from "./stock/Presentation.ts";

const root = createRoot(document.getElementById("root")!);
function render() {
  root.render(
    <StrictMode>
      <App presentation={getPresent()} />
    </StrictMode>,
  );
}

addChangeHandler(render);
render();
