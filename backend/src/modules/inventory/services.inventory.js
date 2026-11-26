const BadRequestError = require("../../shared/error/BadRequest.error");
const NotFoundError = require("../../shared/error/NotFound.error");

class InventroyServices{
    constructor(inventroyRepo){
        this.inventroyRepo = inventroyRepo;
    }

    async create(inventroyData){
        const {productId, stock } = inventroyData;
       
        // convert price to the lowest unit (paisa)
        const availableQuantity = stock;


        const newInventroy = await this.inventroyRepo.createInventory({name, description, price: unitPrice, image, categoryId});
        return newInventroy;
    }

    async findAllInventroy(){
        return await this.InventroyRepo.findAllInventroy();
    }

    async findInventroyDetailsById(InventroyId){
        const existingInventroy = await this.InventroyRepo.findInventroyById(InventroyId);
        if(!existingInventroy){
            logger.error({
                summary: 'FAILED, Inventroy fetching.',
                message: `Can't fetch a Inventroy details, due to invaid Inventroy-id input.`,
                module: 'Inventroy/services.Inventroy: findInventroyDetailsById'
            });
            throw new NotFoundError('No Inventroy found.', {
                code: 'INVALID_ID', 
                description: 'There is no such Inventroy in a catalog.'
            })
        }
        return existingInventroy;
    }

    async findInventroysByName(InventroyName){
        return await this.InventroyRepo.findInventroysByName(InventroyName);
    }

    async updateInventroyById(InventroyId, updatedData){
        const {name, description, price, image} = InventroyData;
        const existingInventroy = await this.InventroyRepo.findInventroyById(InventroyId);
        if(!existingInventroy){
            logger.error({
                summary: 'FAILED, Inventroy updating.',
                message: `Can't update a Inventroy details, due to invaid Inventroy-id input.`,
                module: 'Inventroy/services.Inventroy: updateInventroyById'
            });
            throw new NotFoundError('No Inventroy found.', {
                code: 'INVALID_ID', 
                description: 'There is no such Inventroy in a catalog.'
            })
        }
        const unitPrice = price == existingInventroy.price ? price : price * 100;

        const updatedInventroy = await this.InventroyRepo.updateInventroyById(InventroyId, {name, description, unitPrice, image});
        return updatedInventroy;
    }

    async deleteInventroyById(InventroyId){
        const existingInventroy = await this.InventroyRepo.findInventroyById(InventroyId);
        if(!existingInventroy){
            logger.error({
                summary: 'FAILED, Inventroy deletion.',
                message: `Can't delete a Inventroy, due to invaid Inventroy-id input.`,
                module: 'Inventroy/services.Inventroy: deleteInventroyById'
            });
            throw new NotFoundError('No Inventroy found.', {
                code: 'INVALID_ID', 
                description: 'There is no such Inventroy in a catalog.'
            })
        }
        await this.InventroyRepo.deleteInventroyById(InventroyId);
        return existingInventroy.id;
    }



}


module.exports = InventroyServices