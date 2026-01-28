const serviceModel = require('../models/serviceModel');

exports.createService = async (req, res) => {
    try {
        const { vehicle_number, service_type, date } = req.body;
        
        const result = await serviceModel.addService({
  vehicle_number,
  service_type,
  date,
  user_id: req.user.id
});


        // This line forces [1] to become 1 for SQLite
        const cleanId = Array.isArray(result) ? result[0] : result;

        return res.status(200).json({ 
            message: "Service created successfully!", 
            id: cleanId 
        });
    } catch (error) {
        console.error("Create Error:", error);
        return res.status(500).json({ message: "Error creating record" });
    }
};

exports.getAllServices = async (req, res) => {
    try {
        const userId = req.user.id;
        const services = await serviceModel.getServicesByUser(userId);
        return res.status(200).json(services);
    } catch (error) {
        return res.status(500).json({ message: "Error fetching records" });
    }
};

exports.updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const result = await serviceModel.updateService(id, userId, req.body);

        if (result) {
            return res.status(200).json({ message: "Service record updated" });
        } else {
            return res.status(404).json({ message: "Record not found or unauthorized" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error updating record" });
    }
};

exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const result = await serviceModel.deleteService(id, userId);

        if (result) {
            return res.status(200).json({ message: "Service record deleted" });
        } else {
            return res.status(404).json({ message: "Record not found or unauthorized" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Error deleting record" });
    }
};