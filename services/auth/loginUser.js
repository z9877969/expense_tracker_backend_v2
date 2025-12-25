const { User, Category } = require('../../models');
const {
  createError,
  passwordTools,
  separatesCategoriesByType,
  getTransactionsTotal,
} = require('../../helpers');

const loginUser = async (body) => {
  try {
    const user = await User.findOne({ email: body.email });

    const isPasswordsCompare = user
      ? await passwordTools.compare(body.password, user.password)
      : null;

    if (!user || !isPasswordsCompare) {
      throw createError(403, "Email doesn't exist / Password is wrong");
    }

    const { _id, email, currency, name, avatarUrl } = user;

    const userCategories = await Category.find({ owner: user._id });

    const categories = separatesCategoriesByType(userCategories);
    const transactionsTotal = await getTransactionsTotal(user._id);

    return {
      _id,
      email,
      name,
      avatarUrl,
      categories,
      currency,
      transactionsTotal,
    };
  } catch (error) {
    throw error;
  }
};

module.exports = loginUser;
