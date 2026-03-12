const validate = (schema) => {
  return (req, res, next) => {

    console.log("Validate middleware running");

    const { error } = schema.validate(req.body, {
      abortEarly: false
    });

    if (error) {
      const errors = error.details.map((e) => e.message);
      return res.status(400).json({ errors });
    }

    console.log("Calling next...");
    next();
  };
};

export default validate;