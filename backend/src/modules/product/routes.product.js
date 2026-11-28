const express = require('express');
const productController = require('./controller.product');
const upload = require('../../shared/middleware/multer.middleware');
const validate = require('../../shared/middleware/validator.middleware');
const { createProductSchema, productNameSchema, productIdSchema, updateProductSchema, imageSchema } = require('../../shared/validator/product.validator');
const productRouter = express.Router();



productRouter.get('/ping', (req, res, next)=>{
    return res.status(200).json({
        success: true, 
        message: 'ping is up!', 
        error: null, 
        data: null
    })
});
productRouter.get('/', productController.findAllProduct);
// image upload and validation in all 
productRouter.post('/',
    upload.single("image"),
    validate(imageSchema, "file"),
    validate(createProductSchema), 
    productController.createProduct
);
productRouter.get('/:productName',
    validate(productNameSchema, "params"),
     productController.findProductDetailsByName
    );
productRouter.get('/:productId',
    validate(productIdSchema, "params"), 
    productController.findProductDetailsById
);
productRouter.patch('/:productId',
    upload.single("image"), 
    validate(imageSchema, "file"),
    validate(updateProductSchema), 
    productController.updateProductById
);
productRouter.delete('/:productId',
    validate(productIdSchema, "params"),
    productController.deleteProductById
);


module.exports = productRouter;