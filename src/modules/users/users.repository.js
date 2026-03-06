const { readDb, writeDb } = require("../../../lib/db");

async function getAllUsers() {
  const db = await readDb();
  return db.users || [];
}

async function getUserById(id) {
  const users = await getAllUsers();
  return users.find((user) => user.id === id) || null;
}

async function getUserByEmail(email) {
  const users = await getAllUsers();
  return users.find((user) => user.email === email) || null;
}

async function createUser(user) {
  const db = await readDb();
  db.users = [...(db.users || []), user];
  await writeDb(db);
  return user;
}

async function updateUser(id, updatedUser) {
  const db = await readDb();
  const users = db.users || [];
  const index = users.findIndex((user) => user.id === id);

  if (index < 0) {
    return null;
  }

  users[index] = updatedUser;
  db.users = users;
  await writeDb(db);
  return updatedUser;
}

async function deleteUser(id) {
  const db = await readDb();
  const users = db.users || [];
  const existing = users.find((user) => user.id === id) || null;

  if (!existing) {
    return null;
  }

  db.users = users.filter((user) => user.id !== id);
  await writeDb(db);
  return existing;
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser
};
