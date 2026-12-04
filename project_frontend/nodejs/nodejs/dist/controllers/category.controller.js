"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategory = exports.updateCategory = exports.getCategory = exports.createCategory = void 0;
const category_service_1 = require("../services/category.service");
const categoryService = new category_service_1.CategoryService;
const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'name is required' });
        }
        const c = await categoryService.create(name, description);
        return res.status(200).json(c);
    }
    catch (err) {
        return res.status(500).json({ message: err.message });
    }
};
exports.createCategory = createCategory;
const getCategory = async (req, res) => {
    try {
        const d = await categoryService.findAll();
        return res.status(200).json(d);
    }
    catch (err) {
        return res.status(500).json({ message: err.message });
    }
};
exports.getCategory = getCategory;
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const d = await categoryService.update(id, data);
        return res.status(200).json(d);
    }
    catch (err) {
        return res.status(500).json({ message: err.message });
    }
};
exports.updateCategory = updateCategory;
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const d = await categoryService.delete(id);
        return res.status(200).json({ message: "Deleted Successfully" });
    }
    catch (err) {
        return res.status(500).json({ message: err.message });
    }
};
exports.deleteCategory = deleteCategory;
