const { auth: services } = require('../../services');
const { setAuthCookies } = require('../../helpers');

const registerUserController = async (req, res, next) => {
  try {
    const data = await services.registerUser(req.body);
    const session = await services.session.create(data._id);

    setAuthCookies({
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      res,
    });

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
};

module.exports = registerUserController;
