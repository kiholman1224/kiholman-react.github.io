import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// HashRouter (URLs like .../10/#/explore) because GitHub Pages only serves real
// files: with BrowserRouter, refreshing .../10/explore would return a 404.
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import "./index.css";

// main.jsx is the one file allowed to look up the root element: it is where
// React gets attached to the page. Components never touch the DOM directly.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </HashRouter>
  </StrictMode>
);
