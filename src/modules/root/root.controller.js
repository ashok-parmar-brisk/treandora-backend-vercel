function rootController(req, res) {
  res.status(200).json({
    message: "Simple Node.js API is running",
    architecture: "layered-modular",
    routes: {
      health: "/api/health",
      users: "/api/users",
      userById: "/api/users/:id"
    },
    timestamp: new Date().toISOString()
  });
}

module.exports = {
  rootController
};
