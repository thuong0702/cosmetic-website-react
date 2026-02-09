import React, { useState } from 'react';


export default function ProductTable({ products, fetchProducts, setSection, setEditId }) {
 const [message, setMessage] = useState('');
 const [messageType, setMessageType] = useState('success'); // 'success' hoặc 'error'
 const [visible, setVisible] = useState(false);
 const [loadingId, setLoadingId] = useState(null);


 // Xóa sản phẩm
 const handleDelete = async (id) => {
   if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này không?")) return;
   setLoadingId(id);
   setVisible(false);


   try {
     const res = await fetch('http://localhost/b%e1%ba%a3n%20sao%20mypham%202/mypham-react/controller/product.php', {
       method: 'DELETE',
       body: new URLSearchParams({ id })
     });
     const data = await res.json();
     if (data.status === 'success') {
       setMessage('Xóa sản phẩm thành công!');
       setMessageType('success');
       fetchProducts();
     } else {
       setMessage('Xóa sản phẩm thất bại!');
       setMessageType('error');
     }
   } catch (err) {
     console.error(err);
     setMessage('Lỗi kết nối server!');
     setMessageType('error');
   } finally {
     setVisible(true);
     setLoadingId(null);
     setTimeout(() => setVisible(false), 3000); // 3 giây tự ẩn
   }
 };


 // Chuyển sang màn hình sửa
 const handleEdit = (id) => {
   setEditId(id);
   setSection("edit");
 };


 return (
   <div style={{ width: '80%', margin: '20px auto', backgroundColor: '#fff0f5', padding: '20px', borderRadius: '10px', position: 'relative' }}>
     {/* Thông báo */}
     {visible && (
       <div style={{
         position: 'fixed',
         top: '20px',
         right: '20px',
         padding: '15px 25px',
         backgroundColor: messageType === 'success' ? '#4BB543' : '#FF4C4C',
         color: '#fff',
         borderRadius: '10px',
         boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
         zIndex: 9999,
         fontWeight: 'bold',
         animation: 'fadein 0.3s, fadeout 0.3s 2.7s'
       }}>
         {message}
       </div>
     )}


     <h3 style={{ textAlign: 'center', color: '#d63384' }}>Danh sách sản phẩm</h3>
     <table style={{ width: '100%', borderCollapse: 'collapse' }}>
       <thead>
         <tr style={{ backgroundColor: '#ffb6c1', color: '#fff' }}>
           <th>ID</th>
           <th>Tên sản phẩm</th>
           <th>Giá</th>
           <th>Số lượng</th>
           <th>Hình ảnh</th>
           <th>Hành động</th>
         </tr>
       </thead>
       <tbody>
         {products.map(p => (
           <tr key={p.id} style={{ textAlign: 'center', border: '1px solid #ffb6c1' }}>
             <td>{p.id}</td>
             <td>{p.product_name}</td>
             <td>{p.product_price}₫</td>
             <td>{p.quantity}</td>
             <td>
               <img
                 src={`http://localhost/b%e1%ba%a3n%20sao%20mypham%202/mypham-react/public/uploads/${p.product_image}`}
                 alt={p.product_name}
                 width={100}
                 style={{ borderRadius: '8px' }}
               />
             </td>
             <td>
               <button onClick={() => handleEdit(p.id)} style={{ marginRight: '5px', padding: '5px 10px', borderRadius: '5px', border: 'none', backgroundColor: '#ffa7c4', color: '#fff', cursor: 'pointer' }}>Sửa</button>
               <button
                 onClick={() => handleDelete(p.id)}
                 disabled={loadingId === p.id}
                 style={{ padding: '5px 10px', borderRadius: '5px', border: 'none', backgroundColor: '#d63384', color: '#fff', cursor: 'pointer' }}
               >
                 {loadingId === p.id ? 'Đang xóa...' : 'Xóa'}
               </button>
             </td>
           </tr>
         ))}
       </tbody>
     </table>


     {/* Animation */}
     <style>{`
       @keyframes fadein { from { opacity: 0; } to { opacity: 1; } }
       @keyframes fadeout { from { opacity: 1; } to { opacity: 0; } }
     `}</style>
   </div>
 );
}
