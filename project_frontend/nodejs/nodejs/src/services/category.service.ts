import { ConnectionString } from "../db";
import { Category } from "../entities/category.entity";

export class CategoryService {
    private repo = ConnectionString.getRepository(Category)
    async create(name: string, description: string) {
        const d = new Category();
        d.name = name;
        d.description = description;
        return this.repo.save(d);
    }

    async findAll() {
        return this.repo.find();
    }

    async update(id: string, data: Partial<Category>) {
        return this.repo.update(id, data);
    }

    async delete(id: string) {
        return this.repo.delete(id);
    }
}