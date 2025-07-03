const { User, Category } = require('../../models');
const { separatesCategoriesByType } = require('../../helpers');

const getCurrentUser = async (user, transactionsTotal) => {
  try {
    const { expenses, incomes } = transactionsTotal;
    const userData = await User.findById(
      user._id,
      '-createdAt -password -updatedAt -expensesTotal -incomesTotal'
    );
    const userCategories = await Category.find({ owner: user._id });

    const categories = separatesCategoriesByType(userCategories);

    return {
      ...userData._doc,
      categories,
      transactionsTotal: {
        incomes: incomes ?? 0,
        expenses: expenses ?? 0,
      },
    };
  } catch (error) {
    throw error;
  }
};

module.exports = getCurrentUser;
