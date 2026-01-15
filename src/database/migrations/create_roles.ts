import { pool } from "../database";

export const up = async () => {
  await pool.query(`create table IF NOT EXISTS roles(
        id BIGINT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) UNIQUE NOT NULL,
        is_active TINYINT(1) DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        deleted_at DATETIME DEFAULT NULL
        )`);
  console.log("Table roles created");
};

export const down = async () => {
  await pool.query(`DROP TABLE IF EXISTS roles`);
  console.log("Table roles deleted");
};
