const path = require('node:path');
const { users: services } = require('../../services');

module.exports.removeUserAvatar = async (req, res, next) => {
  try {
    const { user } = req;
    const { name: avatarId } = path.parse(user.avatarUrl);
    await services.removeUserAvatar({
      avatarId,
      userId: user._id,
    });
    res.status(204).json();
  } catch (error) {
    next(error);
  }
};
