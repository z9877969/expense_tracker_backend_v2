const { setAuthCookies } = require('../../helpers');
const { auth: s } = require('../../services');

const loginUser = async (req, res, next) => {
  try {
    
    const user = await s.loginUser(req.body);

    await s.session.clear(user._id);
    const session = await s.session.create(user._id);

    setAuthCookies({
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      res,
    });

    res.json(user);
  } catch (error) {
    next(error);
  }
};

module.exports = loginUser;
