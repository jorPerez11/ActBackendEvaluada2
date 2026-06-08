import express from "express";
import patientLoginController from "../controller/patientLoginController.js"

const router = express.Router();

router.route("/login").post(patientLoginController.login)

export default router;