import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./../index.css";
import App from "./common/App.tsx";
import store from "./common/store/index.ts";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

const root = createRoot(document.getElementById("root")!);

root.render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
