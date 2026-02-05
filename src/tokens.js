const jwt = require("jsonwebtoken");

const JWT_SECRET = "supersecretkey";
const JWT_REFRESH_SECRET = "superrefreshsecret";

const token = jwt.sign(
  { id: "123", email: "user@example.com" }, // payload
  JWT_SECRET,
  { expiresIn: "1h" }
);

const rtoken = jwt.sign(
  { id: "123", email: "user@example.com" }, // payload
  JWT_REFRESH_SECRET,
  { expiresIn: "1h" }
);

console.log("ACCESS TOKEN :",token);
console.log("REFRESH TOKEN",rtoken);