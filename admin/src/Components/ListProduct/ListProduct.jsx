import React, { useEffect, useState } from "react";
import "./ListProduct.css";

const ListProduct = () => {
  const [allproducts, setAllProducts] = useState([]);

  const fetchInfo = async () => {
    await fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => { setAllProducts(data) });
  };

  useEffect(() => {
    fetchInfo();
  }, []);

  const remove_product = async (id) => {
    // الرٹ اب انگلش میں ہے
    if(window.confirm("Are you sure you want to delete this product?")) {
        await fetch(`http://localhost:5000/api/products/${id}`, {
            method: 'DELETE',
        })
        await fetchInfo();
    }
  }

  return (
    <div className="list-product">
      <h1>All Products List</h1>
      <div className="listproduct-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Description</p> {/* ڈسکرپشن کا نیا کالم */}
        <p>Price</p>
        <p>Category</p>
        <p>Action</p> {/* ڈیلیٹ اور ایڈٹ کے لیے */}
      </div>
      <div className="listproduct-allproducts">
        <hr />
        {allproducts.map((product, index) => {
          return (
            <div key={index}>
              <div className="listproduct-format-main listproduct-format">
                <img src={product.image} alt="" className="listproduct-product-icon" />
                <p>{product.title}</p>
                <p className="listproduct-description">{product.description}</p>
                <p>Rs. {product.price}</p>
                <p>{product.category}</p>
                <div className="listproduct-actions">
                    {/* ڈیلیٹ بٹن */}
                    <span onClick={() => {remove_product(product.id)}} className="listproduct-remove-icon">❌</span>
                    {/* ایڈٹ بٹن (آپ اس پر فنکشنلٹی بعد میں جوڑ سکتے ہیں) */}
                    <span className="listproduct-edit-icon" title="Edit coming soon">📝</span>
                </div>
              </div>
              <hr />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ListProduct;