import React from 'react';


export default function Sidebar({ setSection }) {
 return (
   <div className="sidebar">
     <h3>Quản lý</h3>
     <ul>
       <li onClick={() => setSection('add')}>Thêm sản phẩm</li>
       <li onClick={() => setSection('products')}>Quản lý sản phẩm</li>
       <li onClick={() => setSection('orders')}>Quản lý đơn hàng</li>
     </ul>
   </div>
 );
}
