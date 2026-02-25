import React, { useContext, useState } from 'react'
import './ShopCategory.css' 
import { ShopContext } from '../Context/ShopContext'
import dropdown_icon from '../Components/Assets/dropdown_icon.png'
import Item from '../Components/Items/Item'

const ShopCategory = (props) => {
  const {all_product} = useContext(ShopContext);
  const [showSort, setShowSort] = useState(false);
  const [sortType, setSortType] = useState("default");

  // ڈیٹا کو فلٹر کرنے کی لاجک (آپ کے ڈیٹا بیس کالمز کے مطابق)
  let filteredProducts = all_product.filter(item => {
    if (item.category) {
        return props.category.trim().toLowerCase() === item.category.trim().toLowerCase();
    }
    return false;
  });

  // قیمت (price) کے حساب سے ترتیب دینا
  if (sortType === "low-to-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortType === "high-to-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className='shop-category'>
      <img className='shopcategory-banner' src={props.banner} alt="Category Banner" />
      <div className="shopcategory-indexSort">
        <p><span>Showing {filteredProducts.length}</span> out of {all_product.length} products</p>
        <div className="shopcategory-sort" onClick={() => setShowSort(!showSort)}>
          Sort by <img src={dropdown_icon} alt="" />
          {showSort && (
            <ul className="sort-dropdown">
              <li onClick={() => setSortType("default")}>Default</li>
              <li onClick={() => setSortType("low-to-high")}>Price: Low to High</li>
              <li onClick={() => setSortType("high-to-low")}>Price: High to Low</li>
            </ul>
          )}
        </div>
      </div>
      <div className="shopcategory-products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item, i) => (
            <Item 
              key={i} 
              id={item.id} 
              name={item.title} // ڈیٹا بیس کا کالم 'title'
              image={item.image} 
              new_price={item.price} // ڈیٹا بیس کا کالم 'price'
              old_price={item.price + 50} 
            />
          ))
        ) : (
          <div className="no-products">
            <p>Is category mein abhi koi product nahi mili. Category: {props.category}</p>
          </div>
        )}
      </div>
      <div className="shopcategory-loadmore">Explore More</div>
    </div>
  )
}
export default ShopCategory;