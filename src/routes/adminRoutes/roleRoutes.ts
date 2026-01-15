import express, { Router } from "express";
import {
  getAllRoles,
  getDetailRole,
  hardDeleteDataRoles,
  postDataRoles,
  softDeleteDataRoles,
  updateDataRoles,
  updateSoftDeleteDataRoles,
} from "../../controllers/roleController";

const roleRoutes = Router();

roleRoutes.get("/roles", getAllRoles);
roleRoutes.post("/roles", postDataRoles);
roleRoutes.get("/role/:slug", getDetailRole);
roleRoutes.put("/role/:slug", updateDataRoles);
roleRoutes.delete("/soft-delete/role/:slug", softDeleteDataRoles);
roleRoutes.put("/restore/role/:slug", updateSoftDeleteDataRoles);
roleRoutes.delete("/hard-delete/role/:slug", hardDeleteDataRoles);

export default roleRoutes;
