import express from "express";
import patientController from "../controller/patientController.js";
import patientRegisterController from "../controller/patientRegisterController.js";
import patientLoginController from "../controller/patientLoginController.js"
import logoutController from "../controller/patientLogoutController.js";
import upload from "../utils/cloudinaryConfig.js"

const router = express.Router();

router.route("/").get(patientController.getPatients);

router.route("/login").post(patientLoginController.login)

router.route("/register").post(upload.single("profilePhoto"), patientRegisterController.register);

router.route("/logout").post(logoutController.logout)

router.route("/verifyCodeEmail").post(patientRegisterController.verifyCode)

export default router;
