const { parse } = require('cookie');
const ck = require('../../helpers/cookies');
const { createError: createHttpError } = require('../../helpers');
const { auth: s } = require('../../services');

const refreshSession = async (req, res, next) => {
  try {
    const curCookies = parse(req.headers.cookie || '');
    const refreshToken = curCookies.refreshToken;

    if (!refreshToken) {
      throw createHttpError(403, 'Access denied: No refresh token');
    }
    
    const session = await s.session.refresh({
      refreshToken,
    });

    const accessTokenCookie = ck.create(
      ck.COOKIE_NAME.ACCESS_TOKEN,
      session.accessToken
    );

    const refreshTokenCookie = ck.create(
      ck.COOKIE_NAME.REFRESH_TOKEN,
      session.refreshToken
    );

    res.setHeader('Set-Cookie', [accessTokenCookie, refreshTokenCookie]);

    res.json();
  } catch (error) {
    next(error);
  }
};

module.exports = refreshSession;
