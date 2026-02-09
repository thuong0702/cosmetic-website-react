import React from "react";
import "../assets/cart.css"; // CSS dùng chung


const CartItem = ({ item, onDelete }) => {
 return (
   <tr>
     <td>
       <img src={item.product_image} width="60" className="cart-img" />
     </td>
     <td>{item.product_name}</td>
     <td style={{ color: "#ff8fab" }}>
       {item.product_price.toLocaleString()}₫
     </td>
     <td>{item.Soluong}</td>
     <td style={{ color: "#ff8fab" }}>
       {(item.Soluong * item.product_price).toLocaleString()}₫
     </td>
     <td>
       <button
         className="btn btn-danger btn-sm"
         onClick={() => onDelete(item.id_cart)}
       >
         Xóa
       </button>
     </td>
   </tr>
 );
};


export default CartItem;
