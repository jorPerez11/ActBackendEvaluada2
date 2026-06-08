import express from "express";
import diagnosisController from "../controller/diagnosisController.js";

const router = express.Router();

router.route("/").get(diagnosisController.getDiagnosis).post(diagnosisController.insertDiagnosis);

router.route("/:id").put(diagnosisController.updateDiagnosis).delete(diagnosisController.deleteDiagnosis);

export default router;
