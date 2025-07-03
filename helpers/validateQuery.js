const { createError } = require('./error');

const validateQuery = (schema) => (req, _, next) => {
  try {
    const { error } = schema.validate(req.query, { abortEarly: false });
    if (error) {
      throw createError(400, error.message);
    }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = validateQuery;
