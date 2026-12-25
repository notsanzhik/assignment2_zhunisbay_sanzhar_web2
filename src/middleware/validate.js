function validate(validator, partial = false) {
  return (req, res, next) => {
    const { fields, details } = validator(req.body, partial);
    if (details.length > 0) {
      return res.status(400).json({
        error: { status: 400, message: 'Validation failed', details }
      });
    }
    req.validatedBody = fields;
    next();
  };
}

module.exports = validate;