const { createError, updateError } = require('./error');
const tokenTools = require('./tokenTools');
const passwordTools = require('./passwordTools');
const filesTools = require('./filesTools');
const addWaterNotesList = require('./addWaterNotesList');
const getCurrentDayBreakPoints = require('./getCurrentDayBreakPoints');
const getHoursDiff = require('./getHoursDiff');
const getUserAccessToEntity = require('./getUserAccessToEntity');
const createRouter = require('./createRouter');
const separatesCategoriesByType = require('./separatesCategoriesByType');
const getTransactionsTotal = require('./getTransactionsTotal');
const validateDate = require('./validateDate');
const validateQuery = require('./validateQuery');
const { calcCookiesMaxAge } = require('./calcCookiesMaxAge');
const { COOKIE_NAME, create } = require('./cookies');
const { setAuthCookies } = require('./setAuthCookies');
const { generateSessionTokens } = require('./generateSessionTokens');

module.exports = {
  createError,
  updateError,
  tokenTools,
  passwordTools,
  filesTools,
  addWaterNotesList,
  getCurrentDayBreakPoints,
  getHoursDiff,
  getUserAccessToEntity,
  createRouter,
  separatesCategoriesByType,
  getTransactionsTotal,
  validateDate,
  validateQuery,
  calcCookiesMaxAge,
  COOKIE_NAME,
  create,
  setAuthCookies,
  generateSessionTokens,
};
