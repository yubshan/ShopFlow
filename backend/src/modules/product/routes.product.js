const express = require('express');
const productController = require('./controller.product')
const productRouter = express.Router();


productRouter.get('/', productController.findAllProduct);
// immage upload and validation in all 
productRouter.post('/', productController.createProduct);
productRouter.get('/:productName', productController.findProductDetailsByName);
productRouter.get('/:productId', productController.findProductDetailsById);
productRouter.patch('/:productId', productController.updateProductById);
productRouter.delete('/:productId', productController.deleteProductById);


module.exports = productRouter;