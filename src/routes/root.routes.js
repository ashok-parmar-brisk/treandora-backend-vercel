const express = require("express");
const { rootController } = require("../modules/root/root.controller");

const router = express.Router();

router.get("/", rootController);

module.exports = router;
