import React, { useState } from 'react'
import './AddProduct.css'

const AddProduct = () => {
    const [image, setImage] = useState(false);
    const [productDetails, setProductDetails] = useState({ 
        name: "", 
        category: "women", 
        new_price: "", 
        old_price: "" 
    });

    const imageHandler = (e) => { setImage(e.target.files[0]); }
    const changeHandler = (e) => { setProductDetails({ ...productDetails, [e.target.name]: e.target.value }); }

    const Add_Product = async () => {
        if(!image) { alert("Please select an image first!"); return; }

        let responseData;
        let formData = new FormData();
        formData.append('image', image); 

        try {
            const uploadRes = await fetch('http://localhost:5000/upload', {
                method: 'POST',
                body: formData,
            });
            responseData = await uploadRes.json();
        } catch (err) {
            console.error("Upload failed:", err);
            alert("Image upload failed!");
            return;
        }

        if (responseData && (responseData.success === 1 || responseData.image_url)) {
            // ڈیٹا بیس کے مطابق کیز (Keys) کو 'name' اور 'new_price' کر دیا ہے
            const productToSend = {
                name: productDetails.name,
                image: responseData.image_url,
                category: productDetails.category,
                new_price: productDetails.new_price,
                old_price: productDetails.old_price,
                description: "my flat shirts"
            };

            await fetch('http://localhost:5000/addproduct', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productToSend),
            }).then((resp) => resp.json()).then((data) => {
                if(data.success) {
                    alert("Product Added Successfully! ✅");
                    window.location.reload(); 
                } else {
                    alert("Failed to Add to Database ❌");
                }
            }).catch(err => {
                console.error("Product add error:", err);
                alert("Server error while adding product!");
            });
        } else {
            alert("Image server response error! ❌");
        }
    }

    return (
        <div className='add-product'>
            <div className="addproduct-itemfield">
                <p>Product Title</p>
                <input value={productDetails.name} onChange={changeHandler} type="text" name='name' placeholder='Type here' />
            </div>
            <div className="addproduct-price">
                <div className="addproduct-itemfield">
                    <p>Price</p>
                    <input value={productDetails.old_price} onChange={changeHandler} type="text" name="old_price" placeholder='Type here' />
                </div>
                <div className="addproduct-itemfield">
                    <p>Offer Price</p>
                    <input value={productDetails.new_price} onChange={changeHandler} type="text" name="new_price" placeholder='Type here' />
                </div>
            </div>
            <div className="addproduct-itemfield">
                <p>Product Category</p>
                <select value={productDetails.category} onChange={changeHandler} name="category" className='add-product-selector'>
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                    <option value="kid">Kid</option>
                </select>
            </div>
            <div className="addproduct-itemfield">
                <p>Upload Product Image</p>
                <label htmlFor="file-input">
                    <div style={{width: "120px", height: "120px", borderRadius: "10px", border: "2px dashed #ababab", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", overflow: "hidden", background: "#fbfbfb"}}>
                        {image ? <img src={URL.createObjectURL(image)} style={{width: "100%", height: "100%", objectFit: "cover"}} alt="" /> : <span style={{fontSize: "12px", color: "#555", textAlign: "center"}}>Click to<br/>Upload</span>}
                    </div>
                </label>
                <input onChange={imageHandler} type="file" name='image' id='file-input' hidden />
            </div>
            <button onClick={() => { Add_Product() }} className='addproduct-btn'>ADD PRODUCT</button>
        </div>
    )
}
export default AddProduct;