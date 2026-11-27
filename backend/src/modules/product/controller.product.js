const { db } = require("../../prisma/db");
const CategoryRepository = require("../category/repository.category");
const ProductRepository = require("./repository.product");
const ProductServices = require("./services.product");

const productModel = db.orm.public.Product;
const categoryModel = db.orm.public.Category;
const productRepo = new ProductRepository(productModel);
const categoryRepo = new CategoryRepository(categoryModel);
const productService = new ProductServices(productRepo, categoryRepo);

class ProductController{
    constructor(productService){
        this.service = productService;
    }

    createProduct = async (req, res, next) =>{
        try{
            const {name, description, price, categoryId, stock} = req.body;
            const image = req.file.image;
            const newProduct = await this.service.createProduct({name, description, price, image, categoryId, stock});
            loggers.success({
                summary: "COMPLETE, product creation",
                message: `A product with id -${newProduct.id} has been successfully created.`,
                module: 'Product/controller.product: createProduct'
            });
            return res.status(201).json({
                success: true, 
                message: 'Product has been successfully registered.', 
                error:[], 
                data: newProduct
            })
        }catch(error){
            next(error);
        }
    }

    findAllProduct = async(req, res, next) =>{
        try {
            const products = await this.service.findAllProduct();
            return res.status(200).json({
                success: true, 
                message: 'All product has been successfully fetched.', 
                error:[], 
                data: products
            })
        } catch (error) {
            next(error);
        }
    }

    findProductDetailsById = async (req, res, next) =>{
        try {
            const {productId} = req.params.productId;

            const product = await this.service.findProductDetailsById(productId);
            return res.status(200).json({
                success: true, 
                message: 'Product has been successfully fetched.', 
                error:[], 
                data: product
            })

        } catch (error) {
            next(error);
        }
    }

    findProductDetailsByName = async(req, res, next) =>{
        try {
            const {productName} = req.body;
            const products = await this.service.findProductDetailsByName(productName);
            return res.status(200).json({
                success: true, 
                message: 'Products has been successfully fetched.', 
                error:[], 
                data: products
            })

        } catch (error) {
            next(error);
        }
    }

    updateProductById = async(req, res, next)=>{
        try {
            const{productId} = req.params.productId;
            const{name, description, price,stock} = req.body;
            const image = req.file.image;

            const updatedProduct = await this.service.updateProductById(productId, {name, description, price, image, stock});
            loggers.success({
                summary: "COMPLETE, product updation",
                message: `A product with id -${updatedProduct.id} has been successfully updated.`,
                module: 'Product/controller.product: updateProductById'
            });
            return res.status(200).json({
                success: true, 
                message: 'Product has been successfully updated.', 
                error:[], 
                data: updatedProduct
            })
        } catch (error) {
            next(error);
        }
    }

    deleteProductById = async(req, res, next)=>{
        try {
            const {productId} = req.params.productId;

            const id = await this.service.deleteProductById(productId);
            loggers.success({
                summary: "COMPLETE, product deletion",
                message: `A product with id -${id} has been successfully deleted.`,
                module: 'Product/controller.product: deleteProductById'
            });
            return res.status(200).json({
                success: true, 
                message: 'Product has been successfully deleted.', 
                error:[], 
                data: []
            })
        } catch (error) {
            next(error);

        }
    }
}


module.exports = new ProductController(productService)