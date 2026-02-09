import React, { useState } from 'react';


export default function AddProductForm({ fetchProducts, products }) {
 const [product_name, setName] = useState('');
 const [product_price, setPrice] = useState('');
 const [quantity, setQuantity] = useState('');
 const [product_image, setImage] = useState(null);


 const handleSubmit = async (e) => {
   e.preventDefault();


   if (!product_image) {
     alert("Vui lòng chọn ảnh!");
     return;
   }


   const formData = new FormData();
   formData.append("product_name", product_name);
   formData.append("product_price", product_price);
   formData.append("quantity", quantity);
   formData.append("product_image", product_image);


   try {
     const res = await fetch("http://localhost/b%e1%ba%a3n%20sao%20mypham%202/mypham-react/controller/product.php", {
       method: "POST",
       body: formData
     });


     if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
     const data = await res.json();
     alert(data.message);


     fetchProducts(); // load lại danh sách sản phẩm


     setName('');
     setPrice('');
     setQuantity('');
     setImage(null);


   } catch (error) {
     alert("Lỗi kết nối server: " + error.message);
     console.error(error);
   }
 };


 // CSS style
 const containerStyle = {
   width: '70%',
   margin: '0 auto',
   padding: '20px',
   fontFamily: 'Arial, sans-serif',
   backgroundColor: '#fff0f5', // màu hồng phấn nhẹ
   borderRadius: '10px',
   boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
 };


 const formStyle = {
   display: 'flex',
   flexDirection: 'column',
   marginBottom: '30px'
 };


 const inputStyle = {
   marginBottom: '12px',
   padding: '10px',
   fontSize: '16px',
   borderRadius: '5px',
   border: '1px solid #ccc'
 };


 const buttonStyle = {
   padding: '12px 25px',
   fontSize: '16px',
   cursor: 'pointer',
   alignSelf: 'center',
   backgroundColor: '#ffb6c1',
   border: 'none',
   borderRadius: '8px',
   fontWeight: 'bold'
 };


 const tableStyle = {
   width: '100%',
   borderCollapse: 'collapse',
   backgroundColor: '#ffe4e1', // màu hồng nhạt cho bảng
   borderRadius: '10px',
   overflow: 'hidden'
 };


 const thStyle = {
   border: '1px solid #ffb6c1',
   padding: '12px',
   textAlign: 'center',
   backgroundColor: '#ffb6c1',
   color: '#fff',
   fontWeight: 'bold'
 };


 const tdStyle = {
   border: '1px solid #ffb6c1',
   padding: '12px',
   textAlign: 'center',
   fontSize: '16px',
   color: '#333'
 };


 const imgStyle = {
   width: '120px',
   height: '120px',
   objectFit: 'cover',
   borderRadius: '8px'
 };


 return (
   <div style={containerStyle}>
     <h3 style={{ textAlign: 'center', marginBottom: '20px', color: '#d63384' }}>Thêm sản phẩm</h3>


     <form onSubmit={handleSubmit} style={formStyle}>
       <input type="text" placeholder="Tên sản phẩm" value={product_name} onChange={e => setName(e.target.value)} style={inputStyle} required />
       <input type="number" placeholder="Giá" value={product_price} onChange={e => setPrice(e.target.value)} style={inputStyle} required />
       <input type="number" placeholder="Số lượng" value={quantity} onChange={e => setQuantity(e.target.value)} style={inputStyle} required />
       <input type="file" onChange={e => setImage(e.target.files[0])} style={inputStyle} required />
       <button type="submit" style={buttonStyle}>Thêm</button>
     </form>


     {products && products.length > 0 && (
       <table style={tableStyle}>
         <thead>
           <tr>
             <th style={thStyle}>Ảnh</th>
             <th style={thStyle}>Tên sản phẩm</th>
             <th style={thStyle}>Giá</th>
             <th style={thStyle}>Số lượng</th>
           </tr>
         </thead>
         <tbody>
           {products.map((p) => (
             <tr key={p.id}>
               <td style={tdStyle}>
                 {p.image_url ? <img src={p.image_url} alt={p.product_name} style={imgStyle} /> : 'Chưa có ảnh'}
               </td>
               <td style={tdStyle}>{p.product_name}</td>
               <td style={tdStyle}>{p.product_price}</td>
               <td style={tdStyle}>{p.quantity}</td>
             </tr>
           ))}
         </tbody>
       </table>
     )}
   </div>
 );
}
