import diagnosisModel from "../models/diagnosis.js";

const diagnosisController = {};

diagnosisController.getDiagnosis = async (req, res) => {
    try {
        const diagnosis = await diagnosisModel.find();
        res.json(diagnosis);
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (GET)" });
    }
}

diagnosisController.insertDiagnosis = async (req, res) => {
    try {
        const {
            patient_id,
            diagnosis,
            medications,
            medicalNotes
        } = req.body;

        const newDiagnosis = new diagnosisModel({
            patient_id,
            diagnosis,
            medications,
            medicalNotes
        });

        await newDiagnosis.save();
        return res.status(201).json({ message: "Diagnosis Created Succesfully" });

    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (INSERT)" });
    }
};

diagnosisController.updateDiagnosis = async (req, res) => {
    try {
        const {
            patient_id,
            diagnosis,
            medications,
            medicalNotes
        } = req.body;

        await diagnosisModel.findByIdAndUpdate(req.params.id, {
            patient_id,
            diagnosis,
            medications,
            medicalNotes
        },
            { new: true }
        );

        return res.status(200).json({ message: "Diagnosis Updated Succesfully" });
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (UPDATE)" });
    }
};

diagnosisController.deleteDiagnosis = async (req, res) => {

    try {
        await diagnosisModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Diagnosis Deleted Succesfully" });
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (DELETE)" });
    }

}

export default diagnosisController;