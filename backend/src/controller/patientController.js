import patientModel from "../models/patient.js";
import { v2 as cloudinary } from "cloudinary";

const patientController = {};

patientController.getPatients = async (req, res) => {
    try {
        const patients = await patientModel.find();
        res.json(patients);
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (GET)" });
    };
};

patientController.updatePatient = async (req, res) => {
    try {
        const {
            name,
            lastName,
            email,
            password,
            birthDate,
            phone,
            bloodType,
        } = req.body

        const patientFound = await patientModel.findById(req.params.id);

        if (!patientFound) {
            return res.status(404).json({ message: "Patient Not Found" })
        };

        const updatedData = {
            name,
            lastName,
            email,
            password,
            birthDate,
            phone,
            bloodType,
        }

        if (req.files && req.files.length > 0) {
            for (const img of patientFound.profilePhoto) {
                await cloudinary.uploader.destroy(img.public_id);
            }
            updatedData.profilePhoto = req.files.map(file => ({
                image: file.path,
                public_id: file.filename
            }));
        };

        await patientModel.findByIdAndUpdate(req.params.id, updatedData, { new: true });

        return res.status(200).json({ message: "Patient Updated Succesfully" });

    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (UPDATE)" })
    }
}

patientController.deletePatient = async (req, res) => {
    try {
        const foundPatient = await patientModel.findById(req.params.id);

        if (!foundPatient) {
            return res.status(404).json({ message: "Patient Not Found" });
        };

        for (const img of foundPatient.profilePhoto) {
            await cloudinary.uploader.destroy(img.public_id)
        };

        await patientModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({ message: "Patient Deleted Succesfully" })
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (DELETE)" })
    }
}

export default patientController;