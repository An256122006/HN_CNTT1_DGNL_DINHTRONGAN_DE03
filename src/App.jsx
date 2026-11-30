// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
import { Routes, Route, Navigate } from 'react-router-dom';
import ProductTable from './components/ProductTable';
export default function App() {
  return <Routes>
    <Route path="/" element={<Navigate to="/api/products" />} />
    <Route path="/api/products" element={<ProductTable></ProductTable>} />
  </Routes>;
}
