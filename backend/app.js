import express from "express";
import appointmentRoutes from "./src/routes/appointment.js";
import dignosisRoutes from "./src/routes/diagnosis.js";
import equipmentRoutes from "./src/routes/equipment.js";
import patientRoutes from "./src/routes/patient.js";
import specialtyRoutes from "./src/routes/specialty.js"
import recoveryPasswordRoutes from "./src/routes/recoveryPassword.js"
import loginPatient from "./src/routes/loginPatient.js"

import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}));

app.use(cookieParser());

app.use(express.json());

app.use("/api/appointment", appointmentRoutes);
app.use("/api/diagnosis", dignosisRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/specialty", specialtyRoutes);
app.use("/api/recoveryPassword", recoveryPasswordRoutes);
app.use("/api/loginPatient", loginPatient);




export default app;