const Joi = require("joi");


const createItemSchema = Joi.object({
  title: Joi.string().min(3).required(),
  price: Joi.number().min(1).required()
});

module.exports = { createItemSchema };
