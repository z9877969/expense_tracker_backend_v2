const Joi = require('joi');
const { transactionSchema: constants, regex } = require('../../constants');
const validateDate = require('../../helpers/validateDate');

const transactionCreatingSchema = Joi.object({
  type: Joi.string()
    .valid(...Object.values(constants.TRANSACTION_TYPE))
    .required(),
  date: Joi.any()
    .custom((value, helpers) => {
      if (validateDate(value)) return value;
      return helpers.error('any.custom', { message: 'Invalid date' });
    })
    .required(),
  time: Joi.string().pattern(regex.TIME_REGEX).required(),
  category: Joi.string().required(),
  sum: Joi.number()
    .min(constants.TRANSACTION_SUM.MIN)
    .max(constants.TRANSACTION_SUM.MAX)
    .required(),
  comment: Joi.string()
    .min(constants.TRANSACTION_COMMENT_LENGTH.MIN)
    .max(constants.TRANSACTION_COMMENT_LENGTH.MAX),
});

const transactionUpdatingSchema = Joi.object({
  date: Joi.any().custom((value, helpers) => {
    if (validateDate(value)) return value;
    return helpers.error('any.custom', { message: 'Invalid date' });
  }),
  time: Joi.string().pattern(regex.TIME_REGEX),
  category: Joi.string(),
  sum: Joi.number()
    .min(constants.TRANSACTION_SUM.MIN)
    .max(constants.TRANSACTION_SUM.MAX),
  comment: Joi.string()
    .min(constants.TRANSACTION_COMMENT_LENGTH.MIN)
    .max(constants.TRANSACTION_COMMENT_LENGTH.MAX),
});

const getTransactionsQuerySchema = Joi.object({
  date: Joi.string().pattern(
    /20[0-9]{2}-(0[1-9]{1}|1[0-2]{1})-([0-2]{1}[0-9]{1}|3[01]{1})/
  ),
  search: Joi.string().min(3).max(24),
});

module.exports = {
  addTransaction: transactionCreatingSchema,
  updateTransaction: transactionUpdatingSchema,
  getTransactionsQuery: getTransactionsQuerySchema,
};
