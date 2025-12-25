const jwt = require('jsonwebtoken');
const EC = require('../envConfigs');

module.exports.generateSessionTokens = (userId) => {
  const payload = { id: userId };

  return {
    accessToken: jwt.sign(payload, EC.ACCESS_SECRET_KEY, {
      expiresIn: EC.ACCESS_TOKEN_EXPIRES_IN,
    }),
    refreshToken: jwt.sign(payload, EC.REFRESH_SECRET_KEY, {
      expiresIn: EC.REFRESH_TOKEN_EXPIRES_IN,
    }),
  };
};
