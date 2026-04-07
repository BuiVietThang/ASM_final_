const mysql = require("mysql2/promise");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../../.env") });

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "vietthang_realestate",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // Thêm dòng này để debug
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

// Test connection và hiển thị thông báo
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Database connected successfully");
    console.log(
      `📊 Database: ${process.env.DB_NAME || "vietthang_realestate"}`
    );
    console.log(`👤 User: ${process.env.DB_USER || "root"}`);
    connection.release();
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    console.error("Please check:");
    console.error("1. XAMPP MySQL is running (port 3306)");
    console.error('2. Database "vietthang_realestate" exists');
    console.error("3. Credentials in .env file are correct");
  }
})();

module.exports = pool;
