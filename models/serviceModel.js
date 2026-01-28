const { db } = require("../config/db");

// CREATE
const addService = async ({ vehicle_number, service_type, date, user_id }) => {
  return await db("services").insert({
    vehicle_number,
    service_type,
    date,
    user_id
  });
};

// READ (by user)
const getServicesByUser = async (userId) => {
  return await db("services")
    .select(
      "id",
      "vehicle_number",
      "service_type",
      "date",
      "status",
      "user_id"
    )
    .where({ user_id: userId });
};

// UPDATE
const updateService = async (id, userId, data) => {
  return await db("services")
    .where({ id, user_id: userId })
    .update(data);
};

// DELETE
const deleteService = async (id, userId) => {
  return await db("services")
    .where({ id, user_id: userId })
    .del();
};

module.exports = {
  addService,
  getServicesByUser,
  updateService,
  deleteService
};
