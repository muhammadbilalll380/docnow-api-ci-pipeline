const fs = require("fs");

// Docker secret file first, then plain environment variable
function getSecret() {
  const file = process.env.JWT_SECRET_FILE;
  // Path comes from a trusted environment variable (Docker secret mount), not user input
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  if (file && fs.existsSync(file)) {
    // eslint-disable-next-line security/detect-non-literal-fs-filename
    return fs.readFileSync(file, "utf8").trim();
  }
  return process.env.JWT_SECRET;
}

module.exports = { getSecret };
