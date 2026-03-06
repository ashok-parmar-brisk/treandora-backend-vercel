const express = require("express");
const {
  listUsersController,
  createUserController,
  getUserController,
  updateUserController,
  deleteUserController
} = require("../modules/users/users.controller");

const router = express.Router();

router.get("/users", listUsersController);
router.post("/users", createUserController);
router.get("/users/:id", (req, res) => getUserController(req, res, req.params.id));
router.put("/users/:id", (req, res) => updateUserController(req, res, req.params.id));
router.delete("/users/:id", (req, res) =>
  deleteUserController(req, res, req.params.id)
);

module.exports = router;
