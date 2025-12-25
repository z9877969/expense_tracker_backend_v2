const jwt = require('jsonwebtoken');
const { parse } = require('cookie');
const { User, Session } = require('../models');
const { createError, tokenTools, updateError } = require('../helpers');
const ENV_CONFIG = require('../envConfigs');


const accessToken = async (req, res, next) => {
  try {
    const curCookies = parse(req.headers.cookie || '');
    let accessToken = curCookies.accessToken;

    if (!accessToken) {
      throw createError(401, 'Unauthorized: Access token missing');
    }
    const payload = jwt.verify(accessToken, ENV_CONFIG.ACCESS_SECRET_KEY);
    if (!payload.id) {
      throw createError(401, 'Unauthorized: Invalid access token');
    }
    const session = await Session.findOne({ userId: payload.id });
    const user = await User.findById(payload.id);
    if (!session || !user || accessToken !== session.accessToken) {
      throw createError(401, 'Unauthorized: Invalid access token');
    }
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

const refreshToken = async (req, res, next) => {
  try {
    const [bearer, token] = req.headers.authorization.split(' ');

    if (bearer !== 'Bearer' || !token) {
      throw createError(400, 'No token provided');
    }

    try {
      const { id, sid } = await tokenTools.verifyRefreshToken(token);
      if (!id || !sid) {
        throw createError(401);
      }
      const userSession = await Session.findById(sid);
      if (!userSession) {
        throw createError(404, 'Invalid session');
      }

      const user = await User.findById(id);

      if (!user) {
        throw createError(404, 'Invalid user');
      }

      req.user = user;
      req.user.sid = sid;

      return next();
    } catch (error) {
      throw updateError(404, error);
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { accessToken, refreshToken };
