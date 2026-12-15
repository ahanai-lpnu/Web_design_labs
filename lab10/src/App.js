import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { DeviceProvider } from "./context/DeviceContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartModal from "./components/CartModal";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ItemPage from "./pages/ItemPage";
import CartPage from "./pages/CartPage";
import "./App.css";

function App() {
  return (
    <DeviceProvider>
      <Router>
        <Header />
        <CartModal />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:id" element={<ItemPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
        <Footer />
      </Router>
    </DeviceProvider>
  );
}

export default App;
