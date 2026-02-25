const connection = require("../config/db");

// 1. تمام سامان دکھانے کا فنکشن (Get All Products)
const getProducts = (req, res) => {
  const sql = "SELECT * FROM products";
  connection.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// 2. نیا سامان ڈالنے کا فنکشن (Add New Product)
const addProduct = (req, res) => {
  const { title, description, price, image, category, stock } = req.body;
  const sql = "INSERT INTO products (title, description, price, image, category, stock) VALUES (?, ?, ?, ?, ?, ?)";
  
  connection.query(sql, [title, description, price, image, category, stock], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Product Added!", productId: result.insertId });
  });
};

module.exports = { getProducts, addProduct };