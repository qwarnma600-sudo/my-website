import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {};
    for (let index = 0; index < 301; index++) { cart[index] = 0; }
    return cart;
}

const ShopContextProvider = (props) => {
    const [all_product, setAll_Product] = useState([]);

    // 🔽 localStorage support
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : getDefaultCart();
    });

    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await axios.get('http://localhost:5000/allproducts');
                
                const formatted = res.data.map(item => ({
                    id: item.id, 
                    name: item.name,
                    new_price: item.new_price,
                    old_price: item.old_price,
                    image: item.image,
                    category: item.category,
                    description: item.name
                }));
                
                setAll_Product(formatted);

                const userId = localStorage.getItem('userId');
                if(userId) {
                    const cartRes = await axios.post('http://localhost:5000/getcart', { userId });
                    if(cartRes.data){
                        setCartItems(cartRes.data);
                        localStorage.setItem("cartItems", JSON.stringify(cartRes.data));
                    }
                }
            } catch (err) {
                console.log("Error loading products:", err);
            }
        };
        loadData();
    }, []);

    // 🔽 auto save cart
    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = async (itemId) => {
        setCartItems((prev) => {
            const updated = { ...prev, [itemId]: prev[itemId] + 1 };
            localStorage.setItem("cartItems", JSON.stringify(updated));
            return updated;
        });

        alert("Product Added to Cart! ✅");

        const userId = localStorage.getItem('userId');
        if(userId) {
            await axios.post('http://localhost:5000/addtocart', { userId, itemId });
        }
    };

    const removeFromCart = async (itemId) => {
        setCartItems((prev) => {
            const updated = { ...prev, [itemId]: prev[itemId] - 1 };
            localStorage.setItem("cartItems", JSON.stringify(updated));
            return updated;
        });

        const userId = localStorage.getItem('userId');
        if(userId) {
            await axios.post('http://localhost:5000/removefromcart', { userId, itemId });
        }
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = all_product.find((p) => p.id === Number(item));
                if (itemInfo) totalAmount += itemInfo.new_price * cartItems[item];
            }
        }
        return totalAmount;
    };

    const getTotalCartItems = () => {
        let totalItem = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                totalItem += cartItems[item];
            }
        }
        return totalItem;
    };

    const contextValue = { getTotalCartItems, all_product, cartItems, addToCart, removeFromCart, getTotalCartAmount };
    return <ShopContext.Provider value={contextValue}>{props.children}</ShopContext.Provider>
}

export default ShopContextProvider;