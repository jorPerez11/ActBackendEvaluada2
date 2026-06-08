import appointmentModel from "../models/appointment.js";

const appointmentController = {};

appointmentController.getAppointments = async (req, res) => {
    try {
        const appointments = await appointmentModel.find();
        res.json(appointments);
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (GET)" });
    }
};

appointmentController.insertAppointment = async (req, res) => {
    try {
        const {
            patient_id,
            specialty_id,
            appointmentDate,
            reason,
            status,
            observations
        } = req.body;

        const newAppointment = new appointmentModel({
            patient_id,
            specialty_id,
            appointmentDate,
            reason,
            status,
            observations
        });

        await newAppointment.save();

        return res.status(201).json({ message: "Appointment Created Succesfully" });

    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (INSERT)" });
    }
};

appointmentController.deleteAppointment = async (req, res) => {
    try {
        await appointmentModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({ message: "Appointment Deleted Successfully" });

    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (DELETE)" });
    }
}

appointmentController.updateAppointment = async (req, res) => {
    try {
        const {
            patient_id,
            specialty_id,
            appointmentDate,
            reason,
            status,
            observations
        } = req.body;

        await appointmentModel.findByIdAndUpdate(req.params.id, {
            patient_id,
            specialty_id,
            appointmentDate,
            reason,
            status,
            observations
        }, {new: true});

        return res.status(200).json({message: "Appointment Updated Successfully"});

    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (UPDATE)" });
    }
}

export default appointmentController;