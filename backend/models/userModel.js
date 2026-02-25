const connection = require("../config/db");

const createUserTable = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      isAdmin BOOLEAN DEFAULT FALSE,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  connection.query(sql, (err) => {
    if (err) console.log("❌ User Table Error:", err.message);
    else console.log("✅ User Table Ready");
  });
};

module.exports = createUserTable;