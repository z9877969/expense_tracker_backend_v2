const ck = require('./cookies.js');

module.exports.setAuthCookies = ({ accessToken, refreshToken, res }) => {
  const accessTokenCookie = ck.create(ck.COOKIE_NAME.ACCESS_TOKEN, accessToken);

  const refreshTokenCookie = ck.create(
    ck.COOKIE_NAME.REFRESH_TOKEN,
    refreshToken
  );

  res.setHeader('Set-Cookie', [accessTokenCookie, refreshTokenCookie]);
};
