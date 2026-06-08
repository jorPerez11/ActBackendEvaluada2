import equipmentModel from "../models/equipment.js";
import { v2 as cloudinary } from "cloudinary"

const equipmentController = {};

equipmentController.getEquipments = async (req, res) => {
    try {
        const equipment = await equipmentModel.find();
        res.json(equipment);
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (GET)" });
    }
};

equipmentController.insertEquipments = async (req, res) => {
    try {
        const {
            equipmentName,
            dscription,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            location,
            status,
        } = req.body;

        const newEquipment = new equipmentModel({
            equipmentName,
            dscription,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            location,
            status,
            image: req.file.path,
            public_id: req.file.filename
        });

        await newEquipment.save();

        return res.status(201).json({ message: "Equipment Saved Successfully" })
    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (INSERT)" });
    }
};

equipmentController.deleteEquipment = async (req, res) => {
    try {
        const foundEquipment = await equipmentModel.findById(req.params.id);

        if (!foundEquipment) {
            return res.status(404).json({ message: "Equipment Not Found" })
        };

        
        await cloudinary.uploader.destroy(foundEquipment.public_id);
        

        await equipmentModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Equipment Deleted Successfully" })

    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (DELETE)" });
    }
}

equipmentController.updateEquipment = async (req, res) => {
    try {
        const {
            equipmentName,
            dscription,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            location,
            status,
        } = req.body;

        const foundEquipment = await equipmentModel.findById(req.params.id);

        const updatedData = {
            equipmentName,
            dscription,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            location,
            status,
        };

        if (req.file) {
            await cloudinary.uploader.destroy(foundEquipment.public_id);

            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename
        }

        await equipmentModel.findByIdAndUpdate(req.params.id, updatedData, { new: true });

        return res.status(200).json({ message: "Equipment Updated Succesfully" })

    } catch (error) {
        console.log("error: ", error);
        return res.status(500).json({ message: "Internal Server Error (UPDATE)" });
    }
}

export default equipmentController;