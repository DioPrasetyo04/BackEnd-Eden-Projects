import { Router } from "express";
import { getAllUsers, getUserByEmail, postUser } from "../../controllers/userController";
import { uploadDynamic } from "../../utility/multer";

const userRoutes = Router();

userRoutes.get("/users", getAllUsers);
userRoutes.get("/user/:email", getUserByEmail);
userRoutes.post("/user", uploadDynamic.single("avatar"), postUser);

export default userRoutes;