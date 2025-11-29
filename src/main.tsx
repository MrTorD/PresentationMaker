import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./../index.css";
import App from "./common/App.tsx";
import store from "./common/store/index.ts";
import { Provider } from "react-redux";
import { startAutosaving } from "./stock/autosave.ts";

const root = createRoot(document.getElementById("root")!);

startAutosaving(store);

root.render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
