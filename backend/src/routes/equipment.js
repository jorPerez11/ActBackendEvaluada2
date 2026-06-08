import express from "express";
import equipmentController from "../controller/equipmentController.js";
import upload from "../utils/cloudinaryConfig.js"


const router = express.Router();

router.route("/").get(equipmentController.getEquipments).post(upload.single("image"), equipmentController.insertEquipments);

router.route("/:id").put(equipmentController.updateEquipment).delete(equipmentController.deleteEquipment);

export default router;
