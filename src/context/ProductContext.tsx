import React, { createContext, useReducer, ReactNode } from "react";

export interface Product {
  id: number;
  ten: string;
  danhMuc: string;
  gia: number;
  soLuong: number;
  moTa: string;
  image?: string; // thêm image
}

type Action =
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number };

interface State {
  products: Product[];
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
}

const initialProducts: Product[] = [
  { id: 1, ten: "iPhone 15 Pro", danhMuc: "Điện tử", gia: 25000000, soLuong: 10, moTa: "Điện thoại cao cấp", image: "https://source.unsplash.com/random/200x200?phone" },
  { id: 2, ten: "Áo Thun Nam", danhMuc: "Quần áo", gia: 150000, soLuong: 50, moTa: "Áo thun cotton", image: "https://source.unsplash.com/random/200x200?tshirt" },
  { id: 3, ten: "Sách React", danhMuc: "Sách", gia: 200000, soLuong: 30, moTa: "Học React JS từ cơ bản", image: "https://source.unsplash.com/random/200x200?book" },
  { id: 4, ten: "Bánh quy", danhMuc: "Đồ ăn", gia: 50000, soLuong: 100, moTa: "Bánh ngọt thơm ngon", image: "https://source.unsplash.com/random/200x200?cake" },
  { id: 5, ten: "Tai nghe Bluetooth", danhMuc: "Điện tử", gia: 1200000, soLuong: 15, moTa: "Âm thanh chất lượng", image: "https://source.unsplash.com/random/200x200?headphone" },
  { id: 6, ten: "Quần Jean Nữ", danhMuc: "Quần áo", gia: 350000, soLuong: 25, moTa: "Quần jean co giãn", image: "https://source.unsplash.com/random/200x200?jeans" },
  { id: 7, ten: "Chocolate", danhMuc: "Đồ ăn", gia: 70000, soLuong: 60, moTa: "Socola nguyên chất", image: "https://source.unsplash.com/random/200x200?chocolate" },
  { id: 8, ten: "Sách TypeScript", danhMuc: "Sách", gia: 180000, soLuong: 20, moTa: "Học TypeScript nâng cao", image: "https://source.unsplash.com/random/200x200?typescript" },
  { id: 9, ten: "Đồng hồ thông minh", danhMuc: "Điện tử", gia: 3500000, soLuong: 12, moTa: "Theo dõi sức khỏe", image: "https://source.unsplash.com/random/200x200?watch" },
  { id: 10, ten: "Áo khoác Nam", danhMuc: "Quần áo", gia: 500000, soLuong: 18, moTa: "Áo khoác ấm áp", image: "https://source.unsplash.com/random/200x200?jacket" },
];

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_PRODUCT":
      return { products: [...state.products, action.payload] };
    case "UPDATE_PRODUCT":
      return {
        products: state.products.map(p => p.id === action.payload.id ? action.payload : p)
      };
    case "DELETE_PRODUCT":
      return { products: state.products.filter(p => p.id !== action.payload) };
    default:
      return state;
  }
};

export const ProductContext = createContext<ProductContextType>({
  products: [],
  addProduct: () => {},
  updateProduct: () => {},
  deleteProduct: () => {},
});

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, { products: initialProducts });

  const addProduct = (product: Product) => dispatch({ type: "ADD_PRODUCT", payload: product });
  const updateProduct = (product: Product) => dispatch({ type: "UPDATE_PRODUCT", payload: product });
  const deleteProduct = (id: number) => dispatch({ type: "DELETE_PRODUCT", payload: id });

  return (
    <ProductContext.Provider value={{ products: state.products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
