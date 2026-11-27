class ProductRepository{
    constructor(model){
        this.model = model;
    }

    async createProduct(productData){
        return this.model.create(productData);
    }

    async findProductById(productId){
        return this.model.where({id: productId}).include("category", "inventory").first()
    }

    async findProductsByName(productName){
        return this.model.where({name: productName}).select(id, name, price, image).include("category", "inventory").all()
    }

    async findAllProduct(){
        return this.model.include("inventory", "category" ).all();
    }

    async updateProductById(productId, updatedData){
        return this.model.where({id: productId}).update(updatedData);
    }

    async deleteProductById(productId){
        return this.model.where({id: productId}).delete();
    }
}

module.exports = ProductRepository