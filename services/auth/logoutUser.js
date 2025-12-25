const { updateError } = require('../../helpers');
const { Session } = require('../../models');

const logoutUser = async (userId) => {
  const { deletedCount } = await Session.deleteOne({
    userId,
  });

  return deletedCount === 1;
};

module.exports = logoutUser;
