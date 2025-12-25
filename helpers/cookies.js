const { serialize } = require('cookie');
const { calcCookiesMaxAge } = require('./calcCookiesMaxAge.js');
const ENV_CONFIG = require('../envConfigs');

const COOKIE_NAME = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
};

const create = (cookieName, cookieValue) => {
  let expiresIn;
  cookieName === COOKIE_NAME.ACCESS_TOKEN &&
    (expiresIn = ENV_CONFIG.ACCESS_TOKEN_EXPIRES_IN);
  cookieName === COOKIE_NAME.REFRESH_TOKEN &&
    (expiresIn = ENV_CONFIG.REFRESH_TOKEN_EXPIRES_IN);

  return serialize(cookieName, cookieValue, {
    httpOnly: true,
    secure: true,
    sameSite: 'None',
    path: '/',
    maxAge: calcCookiesMaxAge(expiresIn),
  });
};

module.exports = {
  COOKIE_NAME,
  create,
};
