const mysql = require("mysql2");

// Pool استعمال کرنے سے کنکشن کبھی 'Closed State' میں نہیں جائے گا
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "", 
    port: 3307, 
    database: "e_commerce",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// اسے promise-based بنائیں تاکہ ہم await استعمال کر سکیں
module.exports = pool.promise();