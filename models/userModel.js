const { db } = require("../config/db");

const createUser = async ({ username, email, password }) => {
  return await db("users").insert({
    username,
    email,
    password
  });
};

const findByEmail = async (email) => {
  return await db("users").where({ email }).first();
};

module.exports = { createUser, findByEmail };
