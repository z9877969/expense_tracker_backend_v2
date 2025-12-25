const jwt = require('jsonwebtoken');
const {
  createError: createHttpError,
  generateSessionTokens,
} = require('../../helpers');
const { User, Session } = require('../../models');
const EC = require('../../envConfigs.js');

const clear = async (userId) => {
  await Session.deleteOne({ userId });
};

const create = async (userId) => {
  const { accessToken, refreshToken } = generateSessionTokens(userId);
  const session = await Session.create({
    userId: String(userId),
    accessToken,
    refreshToken,
  });

  return session;
};

module.exports.refresh = async ({ refreshToken }) => {
  try {
    const session = await Session.findOne({ refreshToken });
    if (!session) {
      throw createHttpError(403, 'Access denied: Invalid refresh token');
    }
    const { id: userId } = jwt.verify(refreshToken, EC.REFRESH_SECRET_KEY);
    const user = await User.findById(userId);
    if (!user) {
      throw createHttpError(403, 'Access denied: Invalid refresh token');
    }
    await clear(userId);
    const { accessToken, refreshToken: newRefreshToken } = await create(userId);

    return {
      accessToken,
      refreshToken: newRefreshToken,
    };
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw createHttpError(403, 'Access denied: Refresh token expired');
    } else if (error.name === 'JsonWebTokenError') {
      throw createHttpError(403, 'Access denied: Invalid refresh token');
    } else {
      throw error;
    }
  }
};

module.exports.create = create;
module.exports.clear = clear;
