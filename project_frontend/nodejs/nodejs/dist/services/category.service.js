"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryService = void 0;
const db_1 = require("../db");
const category_entity_1 = require("../entities/category.entity");
class CategoryService {
    repo = db_1.ConnectionString.getRepository(category_entity_1.Category);
    async create(name, description) {
        const d = new category_entity_1.Category();
        d.name = name;
        d.description = description;
        return this.repo.save(d);
    }
    async findAll() {
        return this.repo.find();
    }
    async update(id, data) {
        return this.repo.update(id, data);
    }
    async delete(id) {
        return this.repo.delete(id);
    }
}
exports.CategoryService = CategoryService;
