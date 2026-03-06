const usersRepository = require("./users.repository");

function createUserId() {
  return `u_${Date.now()}`;
}

function normalizeName(name) {
  return String(name || "").trim();
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

async function listUsers() {
  return usersRepository.getAllUsers();
}

async function createUser(input) {
  const name = normalizeName(input.name);
  const email = normalizeEmail(input.email);

  if (!name || !email) {
    return { error: "name and email are required", statusCode: 400 };
  }

  const existing = await usersRepository.getUserByEmail(email);
  if (existing) {
    return { error: "email already exists", statusCode: 409 };
  }

  const user = {
    id: createUserId(),
    name,
    email,
    createdAt: new Date().toISOString()
  };

  await usersRepository.createUser(user);
  return { data: user, statusCode: 201 };
}

async function getUser(id) {
  const existing = await usersRepository.getUserById(id);
  if (!existing) {
    return { error: "user not found", statusCode: 404 };
  }

  return { data: existing, statusCode: 200 };
}

async function updateUser(id, input) {
  const current = await usersRepository.getUserById(id);
  if (!current) {
    return { error: "user not found", statusCode: 404 };
  }

  const name = normalizeName(input.name || current.name);
  const email = normalizeEmail(input.email || current.email);

  if (!name || !email) {
    return { error: "name and email are required", statusCode: 400 };
  }

  const emailOwner = await usersRepository.getUserByEmail(email);
  if (emailOwner && emailOwner.id !== id) {
    return { error: "email already exists", statusCode: 409 };
  }

  const updated = {
    ...current,
    name,
    email,
    updatedAt: new Date().toISOString()
  };

  await usersRepository.updateUser(id, updated);
  return { data: updated, statusCode: 200 };
}

async function removeUser(id) {
  const deleted = await usersRepository.deleteUser(id);
  if (!deleted) {
    return { error: "user not found", statusCode: 404 };
  }

  return { data: deleted, statusCode: 200 };
}

module.exports = {
  listUsers,
  createUser,
  getUser,
  updateUser,
  removeUser
};
