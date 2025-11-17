import React, { useState, useContext, useEffect } from "react";
import { ProductContext, Product } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";
import "../styles/ProductForm.css";

interface ProductFormProps {
  existingProduct?: Product;
}

const ProductForm: React.FC<ProductFormProps> = ({ existingProduct }) => {
  const { addProduct, updateProduct } = useContext(ProductContext);
  const navigate = useNavigate();

  const [ten, setTen] = useState("");
  const [danhMuc, setDanhMuc] = useState("");
  const [gia, setGia] = useState<number | "">("");
  const [soLuong, setSoLuong] = useState<number | "">("");
  const [moTa, setMoTa] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (existingProduct) {
      setTen(existingProduct.ten);
      setDanhMuc(existingProduct.danhMuc);
      setGia(existingProduct.gia);
      setSoLuong(existingProduct.soLuong);
      setMoTa(existingProduct.moTa);
    }
  }, [existingProduct]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!ten || ten.length < 3) newErrors.ten = "Tên sản phẩm tối thiểu 3 ký tự";
    if (!danhMuc) newErrors.danhMuc = "Chọn danh mục";
    if (!gia || gia <= 0) newErrors.gia = "Giá phải là số dương";
    if (!soLuong || soLuong <= 0 || !Number.isInteger(soLuong)) newErrors.soLuong = "Số lượng phải là số nguyên dương";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newProduct: Product = {
      id: existingProduct ? existingProduct.id : Date.now(),
      ten,
      danhMuc,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa
    };

    if (existingProduct) {
      updateProduct(newProduct);
    } else {
      addProduct(newProduct);
    }
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>{existingProduct ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Tên sản phẩm" value={ten} onChange={e => setTen(e.target.value)} />
        {errors.ten && <span className="error">{errors.ten}</span>}

        <select value={danhMuc} onChange={e => setDanhMuc(e.target.value)}>
          <option value="">Chọn danh mục</option>
          <option value="Điện tử">Điện tử</option>
          <option value="Quần áo">Quần áo</option>
          <option value="Đồ ăn">Đồ ăn</option>
          <option value="Sách">Sách</option>
          <option value="Khác">Khác</option>
        </select>
        {errors.danhMuc && <span className="error">{errors.danhMuc}</span>}

        <input type="number" placeholder="Giá" value={gia} onChange={e => setGia(Number(e.target.value))} />
        {errors.gia && <span className="error">{errors.gia}</span>}

        <input type="number" placeholder="Số lượng" value={soLuong} onChange={e => setSoLuong(Number(e.target.value))} />
        {errors.soLuong && <span className="error">{errors.soLuong}</span>}

        <textarea placeholder="Mô tả" value={moTa} onChange={e => setMoTa(e.target.value)} />

        <button type="submit">{existingProduct ? "Cập nhật" : "Thêm sản phẩm"}</button>
      </form>
    </div>
  );
};

export default ProductForm;
