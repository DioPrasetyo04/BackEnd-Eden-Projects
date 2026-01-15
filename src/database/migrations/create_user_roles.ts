import { pool } from "../database";

export const up = async () => {
  await pool.query(`create table IF NOT EXISTS user_roles(
        user_id BIGINT NOT NULL,
        role_id BIGINT NOT NULL,

        primary key (user_id, role_id),

        foreign key (user_id) references users(id) on update cascade on delete cascade,
        foreign key (role_id) references roles(id) on update cascade on delete cascade
        )`);
  console.log("Table user_roles created");
};

export const down = async () => {
  await pool.query(`DROP TABLE IF EXISTS user_roles`);
  console.log("Table user_roles deleted");
};
