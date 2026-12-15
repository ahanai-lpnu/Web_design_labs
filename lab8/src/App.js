import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { DeviceProvider } from "./context/DeviceContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ItemPage from "./pages/ItemPage";
import "./App.css";

function App() {
  return (
    <DeviceProvider>
      <Router>
        <div className="app-wrapper">
          <Header />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/catalog/:id" element={<ItemPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </DeviceProvider>
  );
}

export default App;