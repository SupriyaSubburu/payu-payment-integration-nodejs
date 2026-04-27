require('dotenv').config();

module.exports = {
  payu: {
    key: process.env.PAYU_KEY,
    salt: process.env.PAYU_SALT,
    baseUrl: process.env.PAYU_BASE_URL
  }
};