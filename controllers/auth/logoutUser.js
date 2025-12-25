const { COOKIE_NAME } = require('../../helpers');
const { auth: s } = require('../../services');

const logoutUser = async (req, res, next) => {
  try {
    const isLoggedOut = await s.logoutUser(req.user._id);

    if (!isLoggedOut) {
      throw createHttpError(400, 'Invalid session or already logged out');
    }

    res.clearCookie(COOKIE_NAME.ACCESS_TOKEN);
    res.clearCookie(COOKIE_NAME.REFRESH_TOKEN);

    res.status(204).json();
  } catch (error) {
    next(error);
  }
};

module.exports = logoutUser;
