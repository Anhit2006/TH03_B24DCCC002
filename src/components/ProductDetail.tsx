import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/ProductDetail.css";

const ProductDetail: React.FC = () => {
  const { products } = useContext(ProductContext);
  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();
  const product = id ? products.find(p => p.id === Number(id)) : undefined;

  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  return (
    <div className="product-detail">
      <h1>{product.ten}</h1>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
      <button onClick={() => navigate(-1)}>Quay lại</button>
    </div>
  );
};

export default ProductDetail;
