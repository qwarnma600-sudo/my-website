const connection = require("../config/db");

const createProductTable = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      price DECIMAL(10, 2) NOT NULL,
      image VARCHAR(255),
      category VARCHAR(100),
      stock INT DEFAULT 0
    );
  `;
  connection.query(sql, (err) => {
    if (err) console.log("❌ Product Table Error:", err.message);
    else console.log("✅ Product Table Ready");
  });
};

module.exports = createProductTable;