const healthService = require("./health.service");
const { sendJson } = require("../../../lib/http");

async function healthController(req, res) {
  try {
    const payload = await healthService.getHealth();
    return sendJson(res, 200, payload);
  } catch (error) {
    return sendJson(res, 500, {
      status: "error",
      dbConnected: false,
      message: error.message
    });
  }
}

module.exports = {
  healthController
};
