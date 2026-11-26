class InventoryRepository{
    constructor(model){
        this.model = model;
    }

    async createInventory(inventoryData){
        return this.model.create(inventoryData);
    }

    async findInventoryByProductId(productId){
        return this.model.where({productId: productId}).first();
    }

    async findAllInventory(){
        return this.model.all();
    }

    async updateStockById(productId, updatedData){
        return this.model.where({productId: productId}).update(updatedData)
    }
}

module.exports = InventoryRepository