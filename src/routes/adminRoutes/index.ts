import express from "express";
import roleRoutes from "./roleRoutes";

const adminRoutes = express.Router();

adminRoutes.use(roleRoutes);

export default adminRoutes;
