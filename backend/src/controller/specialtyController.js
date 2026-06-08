import specialtyModel from "../models/specialty.js";

const specialtyController = {};

specialtyController.getSpecialties = async (req, res) => {
    try {
        const specialties = await specialtyModel.find();
        res.json(specialties)
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (GET)" });
    }
};

specialtyController.insertSpecialty = async (req, res) => {
    try {
        const {
            specialtyName, description, isAvailable
        } = req.body;

        const newSpecialty = new specialtyModel({
            specialtyName, description, isAvailable
        });

        await newSpecialty.save();

        return res.status(201).json({ message: "Specialty Saved Succesfully" })

    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (INSERT)" });
    }
};

specialtyController.deleteSpecialty = async (req, res) => {
    try {
        await specialtyModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Specialty Deleted Succesfully" });
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (DELETE)" });
    }
};

specialtyController.updateSpecialty = async (req, res) => {
    try {
        const {
            specialtyName, description, isAvailable
        } = req.body;

        const foundSpecialty = await specialtyModel.findById(req.params.id);

        if (!foundSpecialty) {
            return res.status(404).json({ message: "Specialty Not Found" });
        };

        const updatedData = {
            specialtyName, description, isAvailable
        };

        await specialtyModel.findByIdAndUpdate(req.params.id, updatedData, { new: true });

        return res.status(200).json({ message: "Specialty Updated Succesfully" })


    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (UPDATE)" });
    }
};

export default specialtyController;