const { User } = require('../../models');
const { crudTypes } = require('../../constants');

const updateTransactionsTotal = async ({
  user,
  transactionType,
  crudType,
  prevSum = 0,
  newSum,
}) => {
  const totalField = transactionType + 'Total';

  let transactionsTotal = user[totalField];

  switch (crudType) {
    case crudTypes.D:
      transactionsTotal += newSum * -1;
      break;
    case crudTypes.U:
      transactionsTotal += -1 * prevSum + newSum;
      break;
    default:
      transactionsTotal += newSum;
  }

  await User.findByIdAndUpdate(user._id, { [totalField]: transactionsTotal });

  return transactionsTotal;
};

module.exports = updateTransactionsTotal;
