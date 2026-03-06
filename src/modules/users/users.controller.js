const usersService = require("./users.service");
const { parseJsonBody, sendJson } = require("../../../lib/http");

async function listUsersController(req, res) {
  const users = await usersService.listUsers();
  return sendJson(res, 200, { users });
}

async function createUserController(req, res) {
  try {
    const body = await parseJsonBody(req);
    const result = await usersService.createUser(body);

    if (result.error) {
      return sendJson(res, result.statusCode, { message: result.error });
    }

    return sendJson(res, result.statusCode, { user: result.data });
  } catch {
    return sendJson(res, 400, { message: "invalid JSON body" });
  }
}

async function getUserController(req, res, id) {
  const result = await usersService.getUser(id);
  if (result.error) {
    return sendJson(res, result.statusCode, { message: result.error });
  }

  return sendJson(res, result.statusCode, { user: result.data });
}

async function updateUserController(req, res, id) {
  try {
    const body = await parseJsonBody(req);
    const result = await usersService.updateUser(id, body);

    if (result.error) {
      return sendJson(res, result.statusCode, { message: result.error });
    }

    return sendJson(res, result.statusCode, { user: result.data });
  } catch {
    return sendJson(res, 400, { message: "invalid JSON body" });
  }
}

async function deleteUserController(req, res, id) {
  const result = await usersService.removeUser(id);
  if (result.error) {
    return sendJson(res, result.statusCode, { message: result.error });
  }

  return sendJson(res, 200, { message: "user deleted", user: result.data });
}

module.exports = {
  listUsersController,
  createUserController,
  getUserController,
  updateUserController,
  deleteUserController
};
