const { throwHttpError } = require('../errors');

const validate = (schema) => {
  return (req, res, next) => {
    try {
      const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        throwHttpError('VALIDATION_ERROR', errors);
      }

      req.body = value;
      return next();
    } catch (error) {
      return next(error);
    }
  };
};

module.exports = {
  validate,
};
