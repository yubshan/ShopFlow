class ProductRepository{
    constructor(model){
        this.model = model;
    }

    async createProduct(productData){
        return this.model.create(productData);
    }

    async findProductById(productId){
        return this.model.where({id: productId}).include("category").first()
    }

    async findProductsByName(productName){
        return this.model.where({name: productName}).select(id, name, price, image).include("category").all()
    }

    async findAllProduct(){
        return this.model.all();
    }

    async updateProductById(productId, updatedData){
        return this.model.where({id: productId}).update(updatedData)
    }

    async deleteProductById(productId){
        return this.model.where({id: productId}).delete();
    }
}

module.exports = ProductRepository