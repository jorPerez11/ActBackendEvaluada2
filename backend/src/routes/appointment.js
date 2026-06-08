import express from "express";
import appointmentController from "../controller/appointmentController.js";

const router = express.Router();

router.route("/").get(appointmentController.getAppointments).post(appointmentController.insertAppointment);

router.route("/:id").put(appointmentController.updateAppointment).delete(appointmentController.deleteAppointment);

export default router;