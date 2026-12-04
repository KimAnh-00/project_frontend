import { Router } from "express";
import { createCategory, deleteCategory, getCategory, updateCategory } from "../controllers/category.controller";

const router = Router();

router.get('/',getCategory);
router.post('/',createCategory);
router.put('/:id',updateCategory);
router.delete('/:id',deleteCategory);

export default router;
