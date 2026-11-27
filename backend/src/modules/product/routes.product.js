const express = require('express');
const productController = require('./controller.product');
const upload = require('../../shared/middleware/multer.middleware');
const productRouter = express.Router();


productRouter.get('/', productController.findAllProduct);
// immage upload and validation in all 
productRouter.post('/',upload.single("image"), productController.createProduct);
productRouter.get('/:productName', productController.findProductDetailsByName);
productRouter.get('/:productId', productController.findProductDetailsById);
productRouter.patch('/:productId', upload.single("image"), productController.updateProductById);
productRouter.delete('/:productId', productController.deleteProductById);


module.exports = productRouter;