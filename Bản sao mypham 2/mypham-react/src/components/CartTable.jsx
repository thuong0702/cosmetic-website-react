import React from "react";


const CartTable = ({ cartItems, onDeleteItem }) => {
 return (
   <div
     className="table-responsive cart-table p-3 mb-4"
     style={{
       background: "#fff",
       borderRadius: "12px",
       boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
     }}
   >
     <table className="table align-middle mb-0">
       <thead>
         <tr
           style={{
             background: "#ffd6e0",
             color: "#fff",
             textAlign: "center",
           }}
         >
           <th>Hình ảnh</th>
           <th>Tên sản phẩm</th>
           <th>Giá</th>
           <th>Số lượng</th>
           <th>Tổng</th>
           <th>Hành động</th>
         </tr>
       </thead>
       <tbody>
         {cartItems.map((item) => (
           <tr key={item.id_cart}>
             <td>
               <img
                 src={item.product_image}
                 width="60"
                 style={{ borderRadius: "8px" }}
                 alt={item.product_name}
               />
             </td>
             <td>{item.product_name}</td>
             <td style={{ color: "#ff8fab" }}>
               {parseFloat(item.product_price).toLocaleString()}₫
             </td>
             <td>{item.Soluong}</td>
             <td style={{ color: "#ff8fab" }}>
               {(item.Soluong * parseFloat(item.product_price)).toLocaleString()}₫
             </td>
             <td>
               <button
                 className="btn btn-danger btn-sm"
                 onClick={() => onDeleteItem(item.id_cart)}
               >
                 Xóa
               </button>
             </td>
           </tr>
         ))}
       </tbody>
     </table>
   </div>
 );
};


export default CartTable;
