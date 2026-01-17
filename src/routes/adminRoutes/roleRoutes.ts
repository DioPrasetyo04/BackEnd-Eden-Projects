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
import { updateRoleSchema } from "../../Schema/roleSchema";
import { validateRequest } from "../../middlewares/validateRequest";
import { createRoleSchema } from "../../Schema/roleSchema";

const roleRoutes = Router();

roleRoutes.get("/roles", getAllRoles);
roleRoutes.post("/roles", validateRequest(createRoleSchema), postDataRoles);
roleRoutes.get("/role/:slug", getDetailRole);
roleRoutes.put("/role/:slug", validateRequest(updateRoleSchema), updateDataRoles);
roleRoutes.delete("/soft-delete/role/:slug", softDeleteDataRoles);
roleRoutes.put("/restore/role/:slug", updateSoftDeleteDataRoles);
roleRoutes.delete("/hard-delete/role/:slug", hardDeleteDataRoles);

export default roleRoutes;
