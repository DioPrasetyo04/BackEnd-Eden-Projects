import { pool } from "../database";

export const up = async () => {
  await pool.query(`create table IF NOT EXISTS users(
        id BIGINT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(100) NOT NULL,
        avatar VARCHAR(100) DEFAULT NULL,
        address VARCHAR(100) DEFAULT NULL,
        date_of_birth DATE DEFAULT NULL,
        email_verified_at DATETIME DEFAULT NULL,
        religion_id BIGINT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        is_active TINYINT(1) DEFAULT 1,
        deleted_at DATETIME DEFAULT NULL,
        foreign key (religion_id) references religions(id) on update cascade on delete cascade
        )`);
  console.log("Table users created");
};

export const down = async () => {
  await pool.query(`DROP TABLE IF EXISTS users`);
  console.log("Table users deleted");
};
