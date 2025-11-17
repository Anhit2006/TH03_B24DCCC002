import React, { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductList from "./ProductList";
import "../styles/Home.css";

const Home: React.FC = () => {
  const { products, deleteProduct } = useContext(ProductContext);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = products
    .filter(p => p.ten.toLowerCase().includes(search.toLowerCase()))
    .filter(p => (filterCategory ? p.danhMuc === filterCategory : true))
    .filter(p => (minPrice !== "" ? p.gia >= minPrice : true))
    .filter(p => (maxPrice !== "" ? p.gia <= maxPrice : true));

  const productsPerPage = 6;
  const totalPages = Math.ceil(filtered.length / productsPerPage);
  const displayed = filtered.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage);

  return (
    <div className="home">
      <h1>Danh sách sản phẩm</h1>

      <div className="filters">
        <input placeholder="Tìm kiếm..." value={search} onChange={e => setSearch(e.target.value)} />
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="">Tất cả danh mục</option>
          <option value="Điện tử">Điện tử</option>
          <option value="Quần áo">Quần áo</option>
          <option value="Đồ ăn">Đồ ăn</option>
          <option value="Sách">Sách</option>
          <option value="Khác">Khác</option>
        </select>
        <input type="number" placeholder="Giá min" value={minPrice} onChange={e => setMinPrice(Number(e.target.value))} />
        <input type="number" placeholder="Giá max" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
      </div>

      <ProductList products={displayed} deleteProduct={deleteProduct} />

      <div className="pagination">
        <button onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}>Previous</button>
        <span>{currentPage} / {totalPages}</span>
        <button onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}>Next</button>
      </div>
    </div>
  );
};

export default Home;
