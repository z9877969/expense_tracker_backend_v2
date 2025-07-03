const { Transaction } = require('../../models');

module.exports.getTransactions = async (userId, { type, date, search }) => {
  try {
    const transactionSelectors = '-createdAt -updatedAt -owner';
    const categorySelectors = 'categoryName';

    const transactions = await Transaction.find(
      {
        owner: userId,
        type,
        ...(date && { date }),
        ...(search && { comment: { $regex: search, $options: 'i' } }),
      },
      transactionSelectors
    ).populate('category', categorySelectors);

    return transactions;
  } catch (error) {
    throw error;
  }
};
