const connection = require("../config/db");

const adminOnly = (req, res, next) => {
  const { userId } = req.body; // ہم فی الحال ٹیسٹ کے لیے باڈی سے آئی ڈی لے رہے ہیں

  const sql = "SELECT isAdmin FROM users WHERE id = ?";
  connection.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length > 0 && results[0].isAdmin === 1) {
      next(); // اگر ایڈمن ہے تو آگے جانے دو
    } else {
      res.status(403).json({ message: "Access Denied! Only Admin can do this." });
    }
  });
};

module.exports = { adminOnly };