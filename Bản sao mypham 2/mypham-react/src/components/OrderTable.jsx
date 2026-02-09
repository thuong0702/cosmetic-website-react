import React, { useState } from 'react';


export default function OrderTable({ orders, fetchOrders }) {
 const [statusMap, setStatusMap] = useState({});
 const [message, setMessage] = useState('');
 const [messageType, setMessageType] = useState('success'); // 'success' hoặc 'error'
 const [visible, setVisible] = useState(false);
 const [loadingId, setLoadingId] = useState(null);


 const handleSelectChange = (order_id, value) => {
   setStatusMap(prev => ({ ...prev, [order_id]: value }));
 };


 const handleUpdate = async (order_id) => {
   const status = statusMap[order_id] || orders.find(o => o.order_id === order_id).status;
   setLoadingId(order_id);
   setVisible(false);


   try {
     const res = await fetch(
       'http://localhost/b%e1%ba%a3n%20sao%20mypham%202/mypham-react/controller/orders.php',
       {
         method: 'PUT',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ order_id, status })
       }
     );
     const data = await res.json();
     if (data.success) {
       setMessage(`Cập nhật đơn hàng #${order_id} thành công!`);
       setMessageType('success');
       setVisible(true);
       fetchOrders();
     } else {
       setMessage(`Cập nhật đơn hàng #${order_id} thất bại!`);
       setMessageType('error');
       setVisible(true);
     }
   } catch (err) {
     console.error(err);
     setMessage('Lỗi kết nối server!');
     setMessageType('error');
     setVisible(true);
   } finally {
     setLoadingId(null);
     setTimeout(() => setVisible(false), 3000); // 3 giây tự ẩn
   }
 };


 return (
   <div style={{ position: 'relative' }}>
     {/* Bảng thông báo */}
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


     <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
       <thead>
         <tr style={{ backgroundColor: '#ffb6c1', color: '#fff', textAlign: 'center' }}>
           <th>Mã đơn hàng</th>
           <th>Mã người dùng</th>
           <th>Trạng thái</th>
           <th>Sản phẩm</th>
           <th>Cập nhật</th>
         </tr>
       </thead>
       <tbody>
         {orders.map(order => (
           <tr key={order.order_id} style={{ textAlign: 'center', borderBottom: '1px solid #ddd' }}>
             <td>#{order.order_id}</td>
             <td>{order.user_id}</td>
             <td>
               <select
                 value={statusMap[order.order_id] || order.status}
                 onChange={(e) => handleSelectChange(order.order_id, e.target.value)}
                 disabled={loadingId === order.order_id}
                 style={{ padding: '5px 10px', borderRadius: '5px', border: '1px solid #ccc' }}
               >
                 <option>Chờ xác nhận</option>
                 <option>Đang giao</option>
                 <option>Hoàn thành</option>
               </select>
             </td>
             <td>
               <ul style={{ listStyle: 'none', padding: 0 }}>
                 {order.items.map(item => (
                   <li key={item.id}>{item.product_name} x {item.quantity} - {item.product_price}₫</li>
                 ))}
               </ul>
             </td>
             <td>
               <button
                 onClick={() => handleUpdate(order.order_id)}
                 disabled={loadingId === order.order_id}
                 style={{
                   padding: '5px 15px',
                   backgroundColor: '#d63384',
                   color: 'white',
                   border: 'none',
                   borderRadius: '6px',
                   cursor: 'pointer'
                 }}
               >
                 {loadingId === order.order_id ? 'Đang cập nhật...' : 'Cập nhật'}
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


