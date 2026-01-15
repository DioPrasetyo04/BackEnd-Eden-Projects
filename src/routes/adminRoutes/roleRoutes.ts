import express, { Router } from "express";
import {
  deleteDataRoles,
  getAllRoles,
  getDetailRole,
  postDataRoles,
  updateDataRoles,
} from "../../controllers/roleController";

const roleRoutes = Router();

roleRoutes.get("/roles", getAllRoles);
roleRoutes.post("/roles", postDataRoles);
roleRoutes.get("/role/:slug", getDetailRole);
roleRoutes.put("/role/:slug", updateDataRoles);
roleRoutes.delete("/role/:slug", deleteDataRoles);

export default roleRoutes;
