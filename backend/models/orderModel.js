const connection = require("../config/db");

const createOrderTable = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      userId INT,
      totalAmount DECIMAL(10, 2),
      status VARCHAR(50) DEFAULT 'Pending',
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id)
    );
  `;
  connection.query(sql, (err) => {
    if (err) console.log("❌ Order Table Error:", err.message);
    else console.log("✅ Order Table Ready");
  });
};

module.exports = createOrderTable;