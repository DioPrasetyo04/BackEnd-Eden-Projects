import express from "express";
import roleRoutes from "./roleRoutes";
import religionRoutes from "./religionRoutes";
import userRoutes from "./userRoutes";

const adminRoutes = express.Router();

adminRoutes.use(roleRoutes);
adminRoutes.use(religionRoutes);
adminRoutes.use(userRoutes);

export default adminRoutes;
