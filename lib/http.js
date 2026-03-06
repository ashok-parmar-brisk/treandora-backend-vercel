function sendJson(res, statusCode, payload) {
  res.status(statusCode).json(payload);
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";

    req.on("data", (chunk) => {
      data += chunk;
    });

    req.on("end", () => {
      resolve(data);
    });

    req.on("error", (error) => {
      reject(error);
    });
  });
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }

  if (typeof req.body === "string") {
    return JSON.parse(req.body || "{}");
  }

  const rawBody = await readRawBody(req);
  return JSON.parse(rawBody || "{}");
}

module.exports = {
  sendJson,
  parseJsonBody
};
