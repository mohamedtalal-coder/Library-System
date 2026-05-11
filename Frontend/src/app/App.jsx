import React from "react";
import Navbar from "../Layouts/Navbar/Navbar";
import "../assets/Styles/global.css";
import LandingPage from "../Pages/Landing/landingPage";
import LibraryPage from "../Pages/Library/LibraryPage";
function App() {
  return (
    <div>
      <LandingPage />
      <LibraryPage />
    </div>
  );
}

export default App;
