import React from "react";
import ReactDom from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./assets/Styles/global.css";
import App from "./app/App.jsx";
import AppRoutes from "./app/routes/AppRoutes.jsx";
import Navbar from "./Layouts/Navbar/Navbar.jsx";
import Footer from "./Layouts/Footer/Footer.jsx";

ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Navbar />
      <main>
        <AppRoutes />
      </main>
      <Footer/>
    </BrowserRouter>
  </React.StrictMode>,
);
