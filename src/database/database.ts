import mysql from "mysql2/promise";

const DB_URL = process.env.EDEN_DB_URL;
const DB_PORT = process.env.EDEN_DB_PORT;
const DB_NAME = process.env.EDEN_DB_NAME;
const DB_USER = process.env.EDEN_DB_USER;
const DB_PASSWORD = process.env.EDEN_DB_PASSWORD;

let pool: mysql.Pool;

const databaseConfig = async () => {
  try {
    pool = mysql.createPool({
      host: DB_URL,
      port: Number(DB_PORT),
      password: DB_PASSWORD,
      user: DB_USER,
      database: DB_NAME,
      waitForConnections: true,
      connectionLimit: 35,
    });

    // test koneksi
    const connection = await pool.getConnection();
    console.log("Database connected");
    connection.release();
  } catch (error) {
    console.error("Database connection error:", error);
    process.exit(1);
  }
};

export { databaseConfig, pool };
