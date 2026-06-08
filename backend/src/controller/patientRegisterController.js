import patientModel from "../models/patient.js";
import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import { config } from "../../config.js";
 
const patientRegisterController = {};
 
patientRegisterController.register = async (req, res) => {
    try {
        const {
            name,
            lastName,
            email,
            password,
            birthDate,
            phone,
            address,
            bloodType,
            phoneEmergencyContacts,
        } = req.body;
         
        const passwordHash = await bcryptjs.hash(password, 10);
        const randomNumber = crypto.randomBytes(3).toString("hex");
 
        const token = jsonwebtoken.sign({
            randomNumber,
            password: passwordHash,
            name,
            lastName,
            email,
            birthDate,
            phone,
            address,
            bloodType,
            phoneEmergencyContacts,
            profilePhoto: req.file.path,
            public_id: req.file.filename
        }, config.JWT.secret, { expiresIn: "15m" });
 
        res.cookie("registrationCookie", token, {   
            maxAge: 15 * 60 * 1000
        });
 
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_pass
            },
        });
 
        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "verificación de usuario",
            text: `su código de verificacion es ${randomNumber}. Expira en 15 min.`
        };
 
        await transporter.sendMail(mailOptions);
        
        return res.status(200).json({ message: "Email Sent Successfully" });
 
    } catch (error) {
        console.error("Error en register:", error);
        return res.status(500).json({ message: "Internal Server Error (MAIL SEND)" });
    }
};
 
patientRegisterController.verifyCode = async (req, res) => {
    try {
        const { verificationCodeRequest } = req.body;
        const token = req.cookies.registrationCookie;
 
        if (!token) {
            return res.status(400).json({ message: "Session expired or cookie missing" });
        }
 
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
 
        const {
            randomNumber: storedCode,
            name,
            lastName,
            email,
            password,
            birthDate,
            phone,
            address,
            bloodType,
            phoneEmergencyContacts,
            profilePhoto,
            public_id
        } = decoded;
 
        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({ message: "Invalid Code" });
        }
 
        const newPatient = new patientModel({
            name,
            lastName,
            email,
            password,
            birthDate,
            phone,
            address,
            bloodType,
            phoneEmergencyContacts,
            profilePhoto,
            public_id,
            isVerified: true
        });
 
        await newPatient.save();
 
        res.clearCookie("registrationCookie");
        
        return res.status(201).json({ message: "Patient Registered Successfully" });
 
    } catch (error) {
        console.error("Error en Verify:", error);
        
        return res.status(500).json({ message: "Internal Server Error (REGISTER)" });
    }
};
 
export default patientRegisterController;