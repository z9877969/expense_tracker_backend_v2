const { crudTypes } = require('../../constants');
const { transactions: s } = require('../../services');
const { updateTransactionsTotal } = require('../../services/users');

module.exports.removeTransaction = async (req, res, next) => {
  try {
    const transaction = await s.removeTransaction(req.params.id);

    const total = await updateTransactionsTotal({
      user: req.user,
      transactionType: transaction.type,
      crudType: crudTypes.D,
      newSum: transaction.sum,
    });

    res.json({ total });
  } catch (error) {
    next(error);
  }
};
