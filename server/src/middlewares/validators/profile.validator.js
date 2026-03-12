import Joi from 'joi';

const profileValidator = {
  // Schema for updating or creating a profile
  updateProfileSchema: Joi.object({
    bio: Joi.string()
      .max(200)
      .allow('', null)
      .messages({
        'string.max': 'Bio cannot exceed 200 characters'
      }),
    
    avatar: Joi.string()
      .uri()
      .allow('', null)
      .messages({
        'string.uri': 'Avatar must be a valid URL'
      }),

    phoneNumber: Joi.string()
      .pattern(/^[0-9+\s-]{7,15}$/)
      .allow('', null)
      .messages({
        'string.pattern.base': 'Please enter a valid phone number'
      }),

    socialLinks: Joi.object({
      twitter: Joi.string().uri().allow('', null),
      linkedin: Joi.string().uri().allow('', null),
      github: Joi.string().uri().allow('', null)
    })
  })
};

export default profileValidator;