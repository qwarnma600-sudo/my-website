const connection = require("../config/db");

// 1. نیا آرڈر بک کرنے کا فنکشن
const placeOrder = (req, res) => {
  const { userId, totalAmount } = req.body;

  const sql = "INSERT INTO orders (userId, totalAmount) VALUES (?, ?)";
  
  connection.query(sql, [userId, totalAmount], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Order Placed Successfully!", orderId: result.insertId });
  });
};

// 2. تمام آرڈرز دیکھنے کا فنکشن (صرف ایڈمن کے لیے)
const getAllOrders = (req, res) => {
  const sql = "SELECT orders.*, users.name FROM orders JOIN users ON orders.userId = users.id";
  connection.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

module.exports = { placeOrder, getAllOrders };