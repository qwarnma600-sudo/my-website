const express = require("express");
const router = express.Router();
const connection = require("../config/db");

// پراڈکٹ ایڈ کرنے کا راستہ
router.post("/", (req, res) => {
    const { title, image, category, price, description } = req.body;
    
    const sql = "INSERT INTO products (title, image, category, price, description) VALUES (?, ?, ?, ?, ?)";
    
    connection.query(sql, [title, image, category, price, description], (err, result) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({ success: false, message: "Database Error" });
        }
        res.json({ success: true, id: result.insertId });
    });
});

module.exports = router;