class ProductRepository{
    constructor(model){
        this.repo = model;
    }

    async createProduct(productData){
        return this.repo.create(productData);
    }

    async findProductById(productId){
        return this.repo.where({id: productId}).include("category").first()
    }

    async findProductByName(productName){
        return this.repo.where({name: productName}).select(id, name, price, image).include("category").all()
    }

    async findAllProduct(){
        return this.repo.all();
    }
    
}