import express from "express";
import roleRoutes from "./roleRoutes";
import religionRoutes from "./religionRoutes";

const adminRoutes = express.Router();

adminRoutes.use(roleRoutes);
adminRoutes.use(religionRoutes);

export default adminRoutes;
