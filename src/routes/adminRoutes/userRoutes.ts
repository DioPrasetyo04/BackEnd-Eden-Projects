import { Router } from "express";
import { getAllUsers, getAllUsersDeleted, getAllUsersNotDeletedIsDeleted, getUserByEmail, hardDeleteUser, postUser, restoreSoftDeleteUser, softDeleteUser, updateUser } from "../../controllers/userController";
import { uploadDynamic } from "../../utility/multer";
import { validateRequest } from "../../middlewares/validateRequest";
import { createUserSchema, updateUserSchema } from "../../Schema/userSchema";

const userRoutes = Router();

userRoutes.get("/users", getAllUsers);
userRoutes.get("/users/deleted", getAllUsersDeleted);
userRoutes.get("/user/:email", getUserByEmail);
userRoutes.post("/user", uploadDynamic.single("avatar"), validateRequest(createUserSchema) ,postUser);
userRoutes.put("/user/:email", uploadDynamic.single("avatar"), validateRequest(updateUserSchema) ,updateUser);
userRoutes.delete("/soft-delete/user/:email", softDeleteUser);
userRoutes.patch("/restore/user/:email", restoreSoftDeleteUser);
userRoutes.delete("/hard-delete/user/:email", hardDeleteUser);
userRoutes.get("/users/notDeleteIsDeleted", getAllUsersNotDeletedIsDeleted);

export default userRoutes;