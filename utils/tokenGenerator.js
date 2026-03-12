const crypto = require("crypto");
const { getSecretFromDB } = require("./mockDb");

const generateToken = async (email) => {
  try {
    const secret = await getSecretFromDB();

    return crypto
      .createHmac("sha256", secret)
      .update(email)
      .digest("base64");
  } catch (error) {
    // FIX: Properly handle the error instead of swallowing it
    console.error("Failed to generate token:", error.message);
    throw error;
  }
};

module.exports = { generateToken };