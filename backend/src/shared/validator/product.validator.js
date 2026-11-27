const z = require('zod');

const createProductSchema = z.object({
    name: z.string().trim().min(3).max(30).required(), 
    description: z.string().trim().max(300).required(),
    price: z.number().positive().required(),
    categoryId: z.uuid().required(), 
    stock: z.number().positive().gt(0).required()
});

const imageSchema = z.object({
    fieldname: z.string(), 
    originalname: z.string(), 
    mimetype:z.enum([
        "image/jpeg",
        "image/png", 
        "image/webp",
        "image/jpg"
    ]),
    size: z.number().max(5*1024*1024, {
        message: "File size must be less than 5MB"
    })
});

const productIdSchema = z.uuid().required();

const productNameSchema = z.string().trim().min(3).max(30).required();

const updateProductSchema = z.object({
    name: z.string().trim().min(3).max(30).optional(), 
    description: z.string().trim().max(300).optional(),
    price: z.number().positive().optional(),
    categoryId: z.uuid().optional(), 
    stock: z.number().positive().gt(0).optional(),
});

module.exports = {
    createProductSchema, 
    imageSchema, 
    productIdSchema, 
    productNameSchema, 
    updateProductSchema
};