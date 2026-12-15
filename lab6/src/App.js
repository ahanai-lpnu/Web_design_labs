import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import "./App.css";

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <div className="main-content">
        <HomePage />
      </div>
      <Footer />
    </div>
  );
}

export default App;
