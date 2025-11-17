import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import ProductForm from "./ProductForm";

const EditProduct: React.FC = () => {
  const { id } = useParams<{id:string}>();
  const { products } = useContext(ProductContext);
  const product = id ? products.find(p => p.id === Number(id)) : undefined;

  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  return <ProductForm existingProduct={product} />
}

export default EditProduct;
