import React from "react";
import { Product } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";
import "../styles/ProductCard.css";

interface ProductCardProps {
  product: Product;
  deleteProduct: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, deleteProduct }) => {
  const navigate = useNavigate();

  return (
    <div className="product-card">
      <h3>{product.ten}</h3>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <div className="buttons">
        <button onClick={() => navigate(`/products/${product.id}`)}>Chi tiết</button>
        <button onClick={() => navigate(`/edit/${product.id}`)}>Chỉnh sửa</button>
        <button onClick={() => {
          if(window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) deleteProduct(product.id)
        }}>Xóa</button>
      </div>
    </div>
  );
};

export default ProductCard;
