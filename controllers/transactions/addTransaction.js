const { crudTypes } = require('../../constants');
const { transactions: s } = require('../../services');
const { updateTransactionsTotal } = require('../../services/users');

const addTransaction = async (req, res, next) => {
  try {
    const { user, body } = req;
    const transaction = await s.addTransaction(user._id, body);

    const transactionsTotal = await updateTransactionsTotal({
      user,
      transactionType: body.type,
      crudType: crudTypes.C,
      newSum: body.sum,
    });

    res.status(201).json({ transaction, total: transactionsTotal });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addTransaction,
};
