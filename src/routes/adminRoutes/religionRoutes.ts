import { Router } from "express";
import multer from "multer";
import { dynamicStorage, fileFilter, uploadDynamic } from "../../utility/multer";
import {
  createReligion,
  findDetailReligion,
  getAllReligions,
  hardDeleteReligion,
  restoreReligion,
  softDeleteReligion,
  updateReligion,
} from "../../controllers/religionController";

const religionRoutes = Router();

// const storage = dynamicStorage();
// const upload = multer({ storage, fileFilter });

religionRoutes.get("/religions", getAllReligions);
religionRoutes.post("/religions", uploadDynamic.single("photo"), createReligion);
religionRoutes.get("/religion/:slug", findDetailReligion);
religionRoutes.put("/religion/:slug", uploadDynamic.single("photo"), updateReligion);
religionRoutes.delete("/soft-delete/religion/:slug", softDeleteReligion);
religionRoutes.put("/restore/religion/:slug", restoreReligion);
religionRoutes.delete("/hard-delete/religion/:slug", hardDeleteReligion);

export default religionRoutes;
