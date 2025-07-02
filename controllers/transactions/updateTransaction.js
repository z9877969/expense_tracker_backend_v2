const { crudTypes } = require('../../constants');
const { transactions: s } = require('../../services');
const { updateTransactionsTotal } = require('../../services/users');

module.exports.updateTransaction = async (req, res, next) => {
  try {
    const {
      params: { type, id: transactionId },
      body,
      user,
    } = req;
    const transaction = await s.updateTransaction(transactionId, type, body);
    const transactionsTotal = await updateTransactionsTotal({
      user,
      transactionType: type,
      crudType: crudTypes.U,
      newSum: body.sum,
      prevSum: transaction.sum,
    });
    res.json({
      transaction: { ...body, _id: transaction._id },
      total: transactionsTotal,
    });
  } catch (error) {
    next(error);
  }
};
