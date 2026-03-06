const { readDb } = require("../../../lib/db");

async function getHealth() {
  const db = await readDb();
  return {
    status: "ok",
    dbConnected: true,
    usersCount: Array.isArray(db.users) ? db.users.length : 0,
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  getHealth
};
