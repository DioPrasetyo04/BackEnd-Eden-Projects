import dotenv from "dotenv";

dotenv.config();

import { databaseConfig } from "./database";
import { up as createReligions } from "./migrations/create_religions";
import { up as createUsers } from "./migrations/create_users";
import { up as createUserRoles } from "./migrations/create_user_roles";
import { up as createRoles } from "./migrations/create_roles";
const run = async () => {
  await databaseConfig();

  //   await createReligions();
  //   await createRoles();
  await createUsers();
  await createUserRoles();

  console.log("Migration completed");
  process.exit(0);
};

run();
