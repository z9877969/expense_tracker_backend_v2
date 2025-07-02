const { Transaction, User } = require('../models');

module.exports.auditTransactions = async (req, res, next) => {
  try {
    const startDate = new Date();
    startDate.setDate(1); // Початок поточного місяця
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1, 0); // Кінець поточного місяця
    endDate.setHours(23, 59, 59, 999);
    const result = await Transaction.aggregate([
      {
        $match: {
          owner: req.user._id,
          date: {
            $gte: startDate.toISOString().split('T')[0], // Більше або рівно початку місяця
            $lte: endDate.toISOString().split('T')[0], // Менше або рівно кінця місяця
          },
        },
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$sum' },
        },
      },
    ]);
    const transactionsTotal = result.reduce((acc, { _id, total }) => {
      acc[_id] = total;
      return acc;
    }, {});

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        expensesTotal: transactionsTotal.expenses,
        incomesTotal: transactionsTotal.incomes,
      },
      {
        new: true,
      }
    );
    req.user = user;
    req.transactionsTotal = transactionsTotal;
    next();
  } catch (error) {
    next(error);
  }
};
