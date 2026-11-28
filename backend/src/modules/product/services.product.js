const BadRequestError = require("../../shared/error/BadRequest.error");
const NotFoundError = require("../../shared/error/NotFound.error");
const S3StorageService = require("../../shared/services/filebase.service");

class ProductServices{
    constructor(productRepo, categoryRepo, invetory){
        this.productRepo = productRepo
        this.categoryRepo = categoryRepo
        this.invetory = invetory;
    }

    async createProduct(productData){
        const {name, description, price, image, categoryId, stock} = productData;
        // check the validation of category id
        const existingCategory = await this.categoryRepo.findCategoryById(categoryId);
        if(!existingCategory){
            logger.error({
                summary: 'FAILED, product creation.',
                message: `Can't create a product due to invaid category-id input.`,
                module: 'Product/services.product: create'
            });
            throw new NotFoundError('Invalid category, no such category is registered.', {
                code:'INVALID_ID', 
                description: 'There is no such category is registered in system.'
            })
        }
        //handle image
        let fileKey ="";
        if(image){
            fileKey =  await S3StorageService.uploadFile(image);
        }

        // convert price to the lowest unit (paisa)
        const unitPrice = price * 100;

        const newProduct = await this.productRepo.createProduct({name, description, price: unitPrice, image: fileKey, categoryId});
        //latter can be done through rabbit mq. 
        if(image && !newProduct){
            await S3StorageService.deleteFile(fileKey);
        }
        //create inventory 
        const newInventroy = await this.invetory.createInventory({productId: newProduct.id, stock});

        // result 
        const returnData = {
            ...newProduct, 
            stock: newInventroy.availableQuantity
        }
        return returnData;
    }

    async findAllProduct(){
        return await this.productRepo.findAllProduct();
    }

    async findProductDetailsById(productId){
        const existingProduct = await this.productRepo.findProductById(productId);
        if(!existingProduct){
            logger.error({
                summary: 'FAILED, product fetching.',
                message: `Can't fetch a product details, due to invaid product-id input.`,
                module: 'Product/services.product: findProductDetailsById'
            });
            throw new NotFoundError('No product found.', {
                code: 'INVALID_ID', 
                description: 'There is no such product in a catalog.'
            })
        }
        return existingProduct;
    }

    async findProductsByName(productName){
        return await this.productRepo.findProductsByName(productName);
    }

    async updateProductById(productId, updatedData){
        const {name, description, price, image, stock} = updatedData;
        const existingProduct = await this.productRepo.findProductById(productId);
        if(!existingProduct){
            logger.error({
                summary: 'FAILED, product updating.',
                message: `Can't update a product details, due to invaid product-id input.`,
                module: 'Product/services.product: updateProductById'
            });
            throw new NotFoundError('No product found.', {
                code: 'INVALID_ID', 
                description: 'There is no such product in a catalog.'
            })
        }
        let fileKey = existingProduct.image;
        if(image){
            //delete old 
            await S3StorageService.deleteFile(fileKey);
            //upload new
            fileKey = await S3StorageService.uploadFile(image);
        }
        const unitPrice = price === existingProduct.price ? price : price * 100;
        const updateInvetory = existingProduct.invetory.availableQuantity === stock ? false : true;
        let inventory;
        if(updateInvetory){
            inventory = await this.invetory.incrementStockByProductId(existingProduct.id, stock);
        }

        const updatedProduct = await this.productRepo.updateProductById(productId, {name, description, price: unitPrice, image: fileKey});
        //latter can be done through rabbit mq. 
        if(image && updatedProduct.count == 0){
            await S3StorageService.deleteFile(fileKey);
        }
        return {
            ...updatedProduct, 
            stock: inventory.availableQuantity
        };
    }

    async deleteProductById(productId){
        const existingProduct = await this.productRepo.findProductById(productId);
        const fileKey = existingProduct.image;
        if(!existingProduct){
            logger.error({
                summary: 'FAILED, product deletion.',
                message: `Can't delete a product, due to invaid product-id input.`,
                module: 'Product/services.product: deleteProductById'
            });
            throw new NotFoundError('No product found.', {
                code: 'INVALID_ID', 
                description: 'There is no such product in a catalog.'
            })
        }
        await this.productRepo.deleteProductById(productId);
        //delete image from file base only when product is successfully deleted.
        await S3StorageService.deleteFile(fileKey);
        return existingProduct.id;
    }



}


module.exports = ProductServices