import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext";

import Home from "./components/Home";
import ProductDetail from "./components/ProductDetail";
import ProductForm from "./components/ProductForm";
import EditProduct from "./components/EditProduct";

const App: React.FC = () => (
  <ProductProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/add" element={<ProductForm />} />
        <Route path="/edit/:id" element={<EditProduct />} />
      </Routes>
    </Router>
  </ProductProvider>
);

export default App;
