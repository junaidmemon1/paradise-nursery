import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CartProvider } from "./context/CartContext"; // 👈 Import context provider

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <CartProvider> {/* 👈 Wrap App inside provider */}
      <App />
    </CartProvider>
  </React.StrictMode>
);
