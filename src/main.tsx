import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AlertProvider } from "./context/AlertContext";
import { ConfirmProvider } from "./context/ConfirmContext";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <AlertProvider>
        <ConfirmProvider>
          <App />
        </ConfirmProvider>
      </AlertProvider>
    </BrowserRouter>
  </React.StrictMode>
);
