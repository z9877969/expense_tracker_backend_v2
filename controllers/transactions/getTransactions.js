const { transactions: s } = require('../../services');

module.exports.getTransactions = async (req, res, next) => {
  try {
    const {
      user,
      params: { type },
      query: { date = '', search },
    } = req;

    const transactions = await s.getTransactions(user._id, {
      type,
      date,
      search,
    });

    res.json(transactions);
  } catch (error) {
    next(error);
  }
};
