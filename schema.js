const Joi = require('joi');

const joischema = Joi.object({
        listing: Joi.object({
            title: Joi.string().required(),
            description: Joi.string().required(),
            location: Joi.string().required(),
            country: Joi.string().required(),
            price: Joi.number().required().min(0),
            image: Joi.string().allow("")
        }).required()
})

const reviewschema = Joi.object({
    review: Joi.object({
        rating: Joi.number()
            .required()
            .min(1)
            .max(5),

        comment: Joi.string()
            .required()
            .min(3)
            .trim()
    }).required()
});

module.exports = {joischema, reviewschema};