const BadRequestError = require("../../shared/error/BadRequest.error");
const ConflictError = require("../../shared/error/Conflict.error");
const DuplicateError = require("../../shared/error/Duplicate.error");
const NotFoundError = require("../../shared/error/NotFound.error");

class InventroyServices{
    constructor(inventoryRepo){
        this.inventoryRepo = inventoryRepo;
    }
    validateQuantity(quantity) {
        if (!Number.isInteger(quantity) || quantity <= 0) {
            throw new BadRequestError("Invalid stock quantity.", {
                code: "INVALID_QUANTITY",
                description: "Quantity must be a positive integer."
            });
        }
    }
    async createInventory(inventroyData){
        const {productId, stock } = inventroyData;
        this.validateQuantity(stock);
        const existingInventroy = await this.inventoryRepo.findInventoryByProductId(productId);
        if(existingInventroy){
            logger.error({
                summary: 'FAILED, Inventroy creation.',
                message: `Can't create a new Inventroy, due to duplicate entry.`,
                module: 'Inventroy/services.Inventroy: createInventory'
            });
            throw new DuplicateError(`Already has am inventory for product with id-${productId}`, {
                code: 'CONFLICT', 
                description: 'There is already an inventroy for product.'
            })
        }


        const availableQuantity = stock;

        const newInventroy = await this.inventoryRepo.createInventory({availableQuantity, reservedQuantity: 0, productId});
        return newInventroy;
    }

    async findAllInventroy(){
        return await this.inventoryRepo.findAllInventory();
    }

    async findInventoryByProductId(productId){
        const existingInventroy =  await this.inventoryRepo.findInventoryByProductId(productId);
        if(!existingInventroy){
            logger.error({
                summary: 'FAILED, Inventroy fetching.',
                message: `Can't fetch a Inventroy details, due to invaid product-id input.`,
                module: 'Inventroy/services.Inventroy: findInventoryByProductId'
            });
            throw new NotFoundError('No Inventroy found.', {
                code: 'INVALID_ID', 
                description: 'There is no inventory for this product.'
            })
        }
        return existingInventroy;
    }


    async incrementStockByProductId(productId, additionalStock ){
        this.validateQuantity(additionalStock);
        
        const updatedInventroy = await this.inventoryRepo.incrementStock(productId, additionalStock);
        if(updatedInventroy.count === 0){
            logger.error({
                summary: 'FAILED, Inventroy updating.',
                message: `Can't update a Inventroy details, due to invaid product-id input.`,
                module: 'Inventroy/services.Inventroy: incrementStockByProductId'
            });
            throw new NotFoundError('No Inventroy found.', {
                code: 'INVALID_ID', 
                description: 'There is no inventory for this product.'
            })
        }
        return this.inventoryRepo.findInventoryByProductId(productId);
    }

    async decrementStockByProductId(productId, reservedStock){
        this.validateQuantity(reservedStock);

        const updatedInventroy = await this.inventoryRepo.reserveStock(productId, reservedStock);
        if(updatedInventroy.count === 0) {
            const existingInventroy = await this.inventoryRepo.findInventoryByProductId(productId);
            if(!existingInventroy){
                logger.error({
                    summary: 'FAILED, Inventroy updating.',
                    message: `Can't update a Inventroy details, due to invaid product-id input.`,
                    module: 'Inventroy/services.Inventroy: decrementStockByProductId'
                });
                throw new NotFoundError('No Product found.', {
                    code: 'INVALID_ID', 
                    description: 'There is no such Product in a catalog.'
                })
            }
            logger.error({
                summary: 'FAILED, Inventroy updating.',
                message: `Can't update a Inventroy details, due to insufficient stock.`,
                module: 'Inventroy/services.Inventroy: decrementStockByProductId'
            });
            throw new ConflictError('Not enough Product found in inventory.', {
                code: 'DEPLETED', 
                description: 'There is not enough stock in a catalog.'
            })
        }
        return this.inventoryRepo.findInventoryByProductId(productId);
    }

    async clearStockByProductId(productId, checkoutStock){
        this.validateQuantity(checkoutStock);
        const updatedInventroy = await this.inventoryRepo.fulfillReservedStock(productId, checkoutStock);
        if(updatedInventroy.count === 0){
            const existingInventroy = await this.inventoryRepo.findInventoryByProductId(productId);
            if(!existingInventroy){
                logger.error({
                    summary: 'FAILED, Inventroy updating.',
                    message: `Can't update a Inventroy details, due to invaid product-id input.`,
                    module: 'Inventroy/services.Inventroy: clearStockByProductId'
                });
                throw new NotFoundError('No Product found.', {
                    code: 'INVALID_ID', 
                    description: 'There is no such Product in a catalog.'
                })
            }
            logger.error({
                summary: 'FAILED, Inventroy updating.',
                message: `Can't update a Inventroy details, due to insufficient stock.`,
                module: 'Inventroy/services.Inventroy: clearStockByProductId'
            });
            throw new ConflictError('Not enough Product found in inventory.', {
                code: 'DEPLETED', 
                description: 'There is not enough stock in a catalog.'
            })
        }

        return this.inventoryRepo.findInventoryByProductId(productId);

    }

    async releaseReserved(productId, releaseStock){
        this.validateQuantity(releaseStock);
        const updatedInventroy = await this.inventoryRepo.releaseReservedStock(productId, releaseStock);
        if(updatedInventroy.count === 0){
            const existingInventroy = await this.inventoryRepo.findInventoryByProductId(productId);
            if(!existingInventroy){
                logger.error({
                    summary: 'FAILED, Inventroy updating.',
                    message: `Can't update a Inventroy details, due to invaid product-id input.`,
                    module: 'Inventroy/services.Inventroy: releaseReserved'
                });
                throw new NotFoundError('No Product found.', {
                    code: 'INVALID_ID', 
                    description: 'There is no such Product in a catalog.'
                })
            }
            logger.error({
                summary: 'FAILED, Inventroy updating.',
                message: `Can't update a Inventroy details, due to insufficient stock.`,
                module: 'Inventroy/services.Inventroy: releaseReserved'
            });
            throw new ConflictError('Not enough Product found in inventory.', {
                code: 'DEPLETED', 
                description: 'There is not enough stock in a catalog.'
            })
        }

        return this.inventoryRepo.findInventoryByProductId(productId);
    }



}


module.exports = InventroyServices