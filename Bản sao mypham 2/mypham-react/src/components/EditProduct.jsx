import React, { useEffect, useState } from 'react';


export default function EditProduct({ editId, fetchProducts, setSection }) {
 const [product, setProduct] = useState({});
 const [product_image, setImage] = useState(null);


 const API = `http://localhost/${encodeURIComponent("bản sao mypham 2")}/mypham-react/controller/product.php`;


 // Lấy thông tin sản phẩm theo editId
 useEffect(() => {
   if (!editId) return;


   fetch(API)
     .then(res => res.json())
     .then(data => {
       const p = data.find(item => item.id === editId);
       if (p) setProduct(p);
     })
     .catch(err => console.error("Lỗi fetch:", err));
 }, [editId]);


 const handleSubmit = async (e) => {
   e.preventDefault();
   if (!editId) return;


   const formData = new FormData();
   formData.append('action', 'update'); // thêm action=update
   formData.append('id', editId);
   formData.append('product_name', product.product_name);
   formData.append('product_price', product.product_price);
   formData.append('quantity', product.quantity);


   if (product_image) formData.append('product_image', product_image);


   const res = await fetch(API, {
     method: 'POST', // POST + action=update
     body: formData
   });


   const data = await res.json();


   if (data.status === 'success') {
     alert('Cập nhật thành công!');
     fetchProducts();        // làm mới danh sách sản phẩm
     setSection("products"); // quay về danh sách sản phẩm
   } else {
     alert('Lỗi cập nhật: ' + data.message);
   }
 };


 if (!editId) return null; // không hiển thị nếu không có editId


 return (
   <div style={{
     width: '60%',
     margin: '30px auto',
     backgroundColor: '#fff',
     padding: '30px',
     borderRadius: '12px',
     boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
   }}>
     <h3 style={{ textAlign: 'center', color: '#d63384', marginBottom: '20px' }}>Sửa sản phẩm</h3>


     <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
       <input
         type="text"
         value={product.product_name || ''}
         onChange={e => setProduct({ ...product, product_name: e.target.value })}
         placeholder="Tên sản phẩm"
         style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ffc0cb' }}
       />
       <input
         type="number"
         value={product.product_price || 0}
         onChange={e => setProduct({ ...product, product_price: e.target.value })}
         placeholder="Giá"
         style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ffc0cb' }}
       />
       <input
         type="number"
         value={product.quantity || 0}
         onChange={e => setProduct({ ...product, quantity: e.target.value })}
         placeholder="Số lượng"
         style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ffc0cb' }}
       />


       {product.product_image && (
         <div style={{ textAlign: 'center' }}>
           <p>Ảnh hiện tại:</p>
           <img
             src={`http://localhost/${encodeURIComponent("bản sao mypham 2")}/mypham-react/public/uploads/${encodeURIComponent(product.product_image)}`}
             alt=""
             style={{ maxWidth: '150px', borderRadius: '8px', border: '1px solid #ffc0cb' }}
           />
         </div>
       )}


       <input type="file" onChange={(e) => setImage(e.target.files[0])} />


       <button
         type="submit"
         style={{
           padding: '10px',
           backgroundColor: '#d63384',
           color: 'white',
           border: 'none',
           borderRadius: '8px',
           cursor: 'pointer'
         }}
       >
         Lưu
       </button>
     </form>
   </div>
 );
}
