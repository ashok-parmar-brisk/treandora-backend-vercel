const express = require("express");
const rootRoutes = require("./root.routes");
const healthRoutes = require("./health.routes");
const usersRoutes = require("./users.routes");

const router = express.Router();

router.use("/", rootRoutes);
router.use("/api", healthRoutes);
router.use("/api", usersRoutes);

module.exports = router;
