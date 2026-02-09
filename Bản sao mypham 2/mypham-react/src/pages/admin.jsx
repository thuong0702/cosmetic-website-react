import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ProductTable from '../components/ProductTable';
import AddProductForm from '../components/AddProductForm';
import OrderTable from '../components/OrderTable';
import EditProduct from '../components/EditProduct';

export default function AdminPanel() {
  const [section, setSection] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch('/product.php');
    const data = await res.json();
    setProducts(data);
  };

  const fetchOrders = async () => {
    const res = await fetch('/orders.php');
    const data = await res.json();
    setOrders(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  return (
    <div>
      {/* CSS nhúng trực tiếp */}
      <style>{`
        body { font-family: Arial, sans-serif; background: #ffe0e6; margin: 0; }
        .sidebar { width: 250px; background: #ff4d79; color: white; height: 100vh; padding: 20px; position: fixed; top:0; left:0; }
        .sidebar ul { list-style: none; padding: 0; }
        .sidebar ul li { padding: 10px; cursor: pointer; border-bottom: 1px solid #ff4d79; }
        .sidebar ul li:hover { background: #ff3366; }
        .main-content { margin-left: 270px; padding: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; background: white; }
        th, td { border: 1px solid #ff4d79; padding: 10px; text-align: left; vertical-align: middle; }
        img { max-width: 100px; max-height: 80px; }
        button { padding: 5px 10px; margin: 2px; background: #ff4d79; color: white; border: none; border-radius: 5px; cursor: pointer; }
        button:hover { background: #ff3366; }
      `}</style>

      <Sidebar setSection={setSection} />

      <div className="main-content">
        <Header />

        {section === 'products' && (
          <ProductTable
            products={products}
            fetchProducts={fetchProducts}
            setSection={setSection}
            setEditId={setEditId}
          />
        )}

        {section === 'add' && (
          <AddProductForm fetchProducts={fetchProducts} />
        )}

        {section === 'orders' && (
          <OrderTable orders={orders} fetchOrders={fetchOrders} />
        )}

        {section === 'edit' && (
          <EditProduct
            editId={editId}
            fetchProducts={fetchProducts}
            setSection={setSection}
          />
        )}
      </div>
    </div>
  );
}
