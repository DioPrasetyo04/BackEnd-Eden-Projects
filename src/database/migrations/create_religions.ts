import { pool } from "../database";

export const up = async () => {
  await pool.query(`create table IF NOT EXISTS religions(
        id BIGINT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) UNIQUE NOT NULL,
        photo VARCHAR(100) DEFAULT NULL,
        is_active TINYINT(1) DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        deleted_at DATETIME DEFAULT NULL
        )`);
  console.log("Table religions created");
};

export const down = async () => {
  await pool.query(`DROP TABLE IF EXISTS religions`);
  console.log("Table religions deleted");
};
