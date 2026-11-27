class InventoryRepository {
    constructor(model) {
        this.model = model;
    }

    async createInventory(inventoryData) {
        return this.model.create(inventoryData);
    }

    async findInventoryByProductId(productId) {
        return this.model
            .where({ productId })
            .first();
    }

    async findAllInventory() {
        return this.model.all();
    }

    async incrementStock(productId, quantity) {
        return this.model
            .where({ productId })
            .update({
                availableQuantity: {
                    increment: quantity
                }
            });
    }

    async reserveStock(productId, quantity) {
        return this.model
            .where({
                productId,
                availableQuantity: { gte: quantity }
            })
            .update({
                availableQuantity: {
                    decrement: quantity
                },
                reservedQuantity: {
                    increment: quantity
                }
            });
    }

    async releaseReservedStock(productId, quantity) {
        return this.model
            .where({
                productId,
                reservedQuantity: { gte: quantity }
            })
            .update({
                availableQuantity: {
                    increment: quantity
                },
                reservedQuantity: {
                    decrement: quantity
                }
            });
    }

    async fulfillReservedStock(productId, quantity) {
        return this.model
            .where({
                productId,
                reservedQuantity: { gte: quantity }
            })
            .update({
                reservedQuantity: {
                    decrement: quantity
                }
            });
    }
}

module.exports = InventoryRepository;