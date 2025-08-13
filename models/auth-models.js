const db = require("../config/db");
const generateUUID = require("../utils/generateUUID");

const createUserTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS user (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(100) NOT NULL
    )
  `;
  await db.query(sql);
};

const emailIfExists = async (email) => {
  const normalizedEmail = email.trim().toLowerCase();
  const [rows] = await db.query(
    "SELECT * FROM user WHERE email = ? LIMIT 1",
    [normalizedEmail]
  );
  return rows.length > 0 ? rows[0] : null; // ✅ return single object or null
};

const createUser = async (name, email, password) => {
  const id = generateUUID();
  await db.query(
    "INSERT INTO user (id, name, email, password) VALUES (?,?,?,?)",
    [id, name, email.trim().toLowerCase(), password]
  );
  return { id, name, email }; // ✅ return new user data
};

const findUserByEmail = async (email) => {
  const normalizedEmail = email.trim().toLowerCase();
  const [rows] = await db.query(
    "SELECT * FROM user WHERE email = ? LIMIT 1",
    [normalizedEmail]
  );
  return rows.length > 0 ? rows[0] : null; // ✅ return single object or null
};

module.exports = { createUserTable, emailIfExists, createUser, findUserByEmail };
