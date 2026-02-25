import React, { useContext, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import axios from 'axios';
import './CSS/Checkout.css';

const Checkout = () => {
    const { getTotalCartAmount } = useContext(ShopContext);
    const [details, setDetails] = useState({ address: "", city: "", phone: "" });

    const placeOrder = async () => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert("Please Login First");
            return;
        }

        const orderData = {
            userId: userId,
            address: details.address,
            city: details.city,
            phone: details.phone,
            totalAmount: getTotalCartAmount()
        };

        try {
            const res = await axios.post('http://localhost:5000/placeorder', orderData);
            if (res.data.success) {
                alert("Order Placed Successfully! 🎉");
                window.location.replace('/'); // آرڈر کے بعد ہوم پیج پر جائیں
            }
        } catch (error) {
            alert("Something went wrong!");
        }
    };

    return (
        <div className='checkout'>
            <h1>Delivery Details</h1>
            <div className="checkout-container">
                <input type="text" placeholder='Full Address' onChange={(e)=>setDetails({...details, address:e.target.value})} />
                <input type="text" placeholder='City' onChange={(e)=>setDetails({...details, city:e.target.value})} />
                <input type="text" placeholder='Phone Number' onChange={(e)=>setDetails({...details, phone:e.target.value})} />
                <div className="order-summary">
                    <h3>Total Amount: Rs. {getTotalCartAmount()}</h3>
                    <button onClick={placeOrder}>PLACE ORDER (COD)</button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;