import patientModel from "../models/patient.js";
import bcrypt from "bcryptjs";
import config from "../../config.js";
import jsonwebtoken from "jsonwebtoken";

const patientLoginController = {};

patientLoginController.login = async (req, res) => {

    const { email, password } = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid Email" })
    };

    try {
        const foundPatient = await patientModel.findOne({ email });

        if (!foundPatient) {
            return res.status(404).json({ message: "Email Not Found" });
        };

        if (foundPatient.timeOut && foundPatient.timeOut > Date.now()) {
            return res.status(403).json({ message: "Exceeded Login Attempts" })
        };

        const isMatch = await bcrypt.compare(password, foundPatient.password);

        if (!isMatch) {
            foundPatient.loginAttempts = (foundPatient.loginAttempts || 0) + 1;

            if (foundPatient.loginAttempts >= 5) {
                foundPatient.timeOut = Date.now() + 15 - 60 + 1000;
                foundPatient.loginAttempts = 0;
                await foundPatient.save();
                return res.status(400).json({ message: "Excedeed Login Attempts" })
            }
        }

        foundPatient.loginAttempts = 0;
        foundPatient.timeOut = null;
        await foundPatient.save();
        const token = jsonwebtoken.sign({
            id: foundPatient._id,
            email: foundPatient.email
        }, config.JWT.secret,
            { expiresIn: "30d" }
        );

        res.cookie("authcookie", token);
        return res.status(200).json({ message: "Login Successful" })

    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({ message: "Internal Server Error (LOGIN)" })
    }
};

export default patientLoginController;