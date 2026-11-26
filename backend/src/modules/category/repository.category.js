class CategoryRepository{
    constructor(model){
        this.model = model;
    }

    async createCategory(categoryData){
        return this.model.create(categoryData);
    }

    async findCategoryById(categoryId){
        return this.model.where({id: categoryId}).first()
    }

    async findAllCategory(){
        return this.model.all();
    }

    async deleteCategoryById(categoryId){
        return this.model.where({id: categoryId}).delete();
    }
}

module.exports = CategoryRepository