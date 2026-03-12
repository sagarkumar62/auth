import Joi from "joi";

// Rules for the Login attempt
export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

// Rules for verifying a token
export const verifyTokenSchema = Joi.object({
  token: Joi.string().hex().length(40).required()
});