const connection = require("../config/db");

const registerUser = (req, res) => {
  const { name, email, password } = req.body;
  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  connection.query(sql, [name, email, password], (err, result) => {
    if (err) return res.status(500).json({ message: "Error", error: err.message });
    res.status(201).json({ message: "User Registered!", userId: result.insertId });
  });
};

const loginUser = (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  connection.query(sql, [email, password], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) {
      res.status(200).json({ message: "Login Successful!", user: results[0] });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });
};

// کسی یوزر کو ایڈمن بنانے کا فنکشن
const makeAdmin = (req, res) => {
  const { id } = req.params;
  const sql = "UPDATE users SET isAdmin = 1 WHERE id = ?";
  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ message: "User is now an Admin!" });
  });
};

module.exports = { registerUser, loginUser, makeAdmin };