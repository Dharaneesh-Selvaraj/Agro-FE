const mysql = require('mysql2/promise');
require('dotenv').config();

function getDbConfig() {
  if (process.env.DATABASE_URL) {
    try {
      const url = new URL(process.env.DATABASE_URL);
      const useSsl = process.env.DB_SSL === 'true' || url.searchParams.get('ssl') !== null || (process.env.NODE_ENV === 'production' && url.hostname !== 'localhost');
      return {
        host: url.hostname,
        port: parseInt(url.port, 10) || 3306,
        user: decodeURIComponent(url.username),
        password: decodeURIComponent(url.password),
        database: url.pathname.replace(/^\//, '') || process.env.DB_NAME || 'agrosystem',
        ssl: useSsl ? { rejectUnauthorized: false } : undefined
      };
    } catch (err) {
      console.warn("Invalid DATABASE_URL, falling back to individual env variables:", err.message);
    }
  }

  const useSsl = process.env.DB_SSL === 'true' || (process.env.NODE_ENV === 'production' && process.env.DB_HOST && process.env.DB_HOST !== 'localhost');
  return {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'agrosystem',
    ssl: useSsl ? { rejectUnauthorized: false } : undefined
  };
}

let pool;

async function initDB() {
  try {
    const config = getDbConfig();
    const dbName = config.database;

    // 1. Try to ensure database exists (if user has CREATE DATABASE permission)
    try {
      const { database, ...connectConfigWithoutDb } = config;
      const connection = await mysql.createConnection(connectConfigWithoutDb);
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
      console.log(`Database \`${dbName}\` ensured.`);
      await connection.end();
    } catch (e) {
      console.log(`[DB] Direct database creation skipped: ${e.message}. Connecting directly to \`${dbName}\`...`);
    }

    // 2. Connect to the database using a pool
    pool = mysql.createPool({
      ...config,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      multipleStatements: true
    });

    // 3. Create customers table
    const createCustomersTable = `
      CREATE TABLE IF NOT EXISTS customers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NULL,
        phone VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NULL,
        is_verified TINYINT(1) DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await pool.query(createCustomersTable);

    // Apply safe migrations for existing tables
    try {
      await pool.query("ALTER TABLE customers MODIFY COLUMN password VARCHAR(255) NULL;");
    } catch (e) {}
    try {
      await pool.query("ALTER TABLE customers MODIFY COLUMN email VARCHAR(255) NULL;");
    } catch (e) {}
    try {
      await pool.query("ALTER TABLE customers ADD COLUMN is_verified TINYINT(1) DEFAULT 1;");
    } catch (e) {}

    console.log("Customers table ensured.");

    // 4. Create products table
    const createProductsTable = `
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) DEFAULT 0,
        description TEXT,
        category VARCHAR(100) DEFAULT 'General',
        subCategory VARCHAR(100) DEFAULT 'General',
        image VARCHAR(255),
        rating DECIMAL(3, 1) DEFAULT 0,
        reviews INT DEFAULT 0,
        tags JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await pool.query(createProductsTable);
    try {
      await pool.query("ALTER TABLE products MODIFY COLUMN image TEXT;");
    } catch (e) {}
    console.log("Products table ensured.");

    // 5. Auto-seed products if table is empty
    const [countRows] = await pool.query("SELECT COUNT(*) AS count FROM products");
    if (countRows[0].count === 0 && (process.env.AUTO_SEED === 'true' || !process.env.AUTO_SEED)) {
      console.log("Products table is empty. Seeding default products from seed.sql...");
      const fs = require('fs');
      const path = require('path');
      const sqlFile = path.join(__dirname, '..', 'seed.sql');
      if (fs.existsSync(sqlFile)) {
        const sqlContent = fs.readFileSync(sqlFile, 'utf8');
        await pool.query(sqlContent);
        console.log("Successfully seeded default products into MySQL!");
      } else {
        console.warn("seed.sql file not found at", sqlFile);
      }
    } else {
      console.log(`Database currently has ${countRows[0].count} products.`);
    }
    
    return pool;
  } catch (error) {
    console.error("Error initializing database:", error);
    process.exit(1); // Stop the server if DB fails
  }
}

// Export a function to get the pool
function getPool() {
  if (!pool) {
    throw new Error("Database not initialized yet.");
  }
  return pool;
}

module.exports = { initDB, getPool };
