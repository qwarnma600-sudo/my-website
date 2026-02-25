import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AddProduct from './Components/AddProduct/AddProduct';
import ListProduct from './Components/ListProduct/ListProduct';

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex' }}>
        {/* Sidebar / Navigation */}
        <div style={{ width: '200px', height: '100vh', background: '#f0f0f0', padding: '20px', borderRight: '1px solid #ccc' }}>
          <h2>Admin Panel</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ margin: '15px 0' }}>
              <Link to="/" style={{ textDecoration: 'none', color: 'blue', fontWeight: 'bold' }}>➕ Add Product</Link>
            </li>
            <li style={{ margin: '15px 0' }}>
              <Link to="/listproduct" style={{ textDecoration: 'none', color: 'blue', fontWeight: 'bold' }}>📜 Product List</Link>
            </li>
          </ul>
        </div>

        {/* Main Content Area */}
        <div style={{ flex: 1, padding: '20px' }}>
          <Routes>
            <Route path="/" element={<AddProduct />} />
            <Route path="/listproduct" element={<ListProduct />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;