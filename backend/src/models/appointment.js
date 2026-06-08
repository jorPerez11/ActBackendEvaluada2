import mongoose, {Schema, model} from "mongoose";

const appointmentSchema = new Schema({
    patient_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient"
    },
    specialty_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Specialty"
    },
    appointmentDate: {
        type: Date
    },
    reason: {
        type: String
    },
    status: {
        type: String
    },
    observations: {
        type: String
    },
}, {
    timestamps: true,
    strict: false
});

export default model ("Appointment", appointmentSchema);