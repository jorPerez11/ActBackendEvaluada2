import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import nodemailer from "nodemailer";
import config from "../../config.js";
import crypto from "crypto";
import patientModel from "../models/patient.js";

const recoveryPasswordController = {};

recoveryPasswordController.requestCode = async (req, res) => {
    try {
        const { email } = req.body;
        const userFound = await patientModel.findOne({ email });

        if (!userFound) {
            return res.status(404).json({ message: "Patient Not Found" });
        };

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign({
            email,
            randomCode,
        }, config.JWT.secret,
            { expiresIn: "15m" }
        );

        res.cookie("recoveryCookie", token, { maxAge: 15 * 60 * 100 });
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_pass
            }
        });

        const mailOptions = ({
            from: config.email.user_email,
            to: email,
            subject: "Código de verificación",
            body: "Codigo expira en 15 min",
            text: `Su código es:  ${randomCode} El codigo expira en 15 minutos.`
        });

        transporter.sendMail(mailOptions, (error, options) => {
            if (error) {
                return res.status(500).json({ message: "Internal Server Error (MAIL SEND)" })
            };
        });

        return res.status(200).json({ message: "Code Sent Succesfully" })


    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({ message: "Internal Server Error (REQUEST CODE)" })
    }
};

recoveryPasswordController.verifyCode = async (req, res) => {
    try {
        const { code } = req.body;
        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if (code !== decoded.randomCode) {
            return res.status(400).json({ message: "Invalid Code" });
        }

        const newToken = jsonwebtoken.sign({
            email: decoded.email,
            verified: true
        }, config.JWT.secret,
            { expiresIn: "15m" }
        );

        res.cookie("newRecoveryCookie", newToken, { maxAge: 15 * 60 * 100 });
        return res.status(200).json({ message: "Code Verified" })

    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({ message: "Internal Server Error (CODE VERIFICATION)" })
    }
};

recoveryPasswordController.newPassword = async (req, res) => {
    try {
        const { newPassword, confirmPassword } = req.body;

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "Password Doesnt Match" })
        };

        const token = req.cookies.newRecoveryCookie
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if (!decoded.verified) {
            return res.status(400).json({ message: "Code Not Found" })
        };

        const passwordHash = await bcryptjs.hash(newPassword, 10);

        await patientModel.findOneAndUpdate({ email: decoded.email }, { password: passwordHash }, { new: true });

        res.clearCookie("newRecoveryCookie");

        return res.status(200).json({ message: "Password Updated" })

    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({ message: "Internal Server Error (NEW PASSWORD)" })
    }
}

export default recoveryPasswordController;


