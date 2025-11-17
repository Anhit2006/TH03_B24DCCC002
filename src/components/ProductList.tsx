import React from "react";
import { Product } from "../context/ProductContext";
import ProductCard from "./ProductCard";
import "../styles/ProductList.css";

interface ProductListProps {
  products: Product[];
  deleteProduct: (id: number) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, deleteProduct }) => {
  return (
    <div className="product-list">
      {products.map(p => (
        <ProductCard key={p.id} product={p} deleteProduct={deleteProduct} />
      ))}
    </div>
  );
};

export default ProductList;
