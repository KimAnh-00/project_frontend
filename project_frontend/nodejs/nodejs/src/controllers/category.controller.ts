import { CategoryService } from "../services/category.service";
import { Request, Response } from 'express';

const categoryService = new CategoryService;

export const createCategory = async(req: Request,res: Response) => {
    try{
        const { name,description } = req.body;
        if( !name ){
            return res.status(400).json({message: 'name is required'});
        }
        const c = await categoryService.create(name,description);
        return res.status(200).json(c);
    }catch(err: any){
        return res.status(500).json({message: err.message})
    }
}
export const getCategory = async(req: Request, res: Response) => {
    try {
        const d = await categoryService.findAll();
        return res.status(200).json(d);
    }catch(err: any) {
        return res.status(500).json({ message: err.message });
    }
}

export const updateCategory = async(req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const d = await categoryService.update(id, data);
        return res.status(200).json(d);
    }catch(err: any) {
        return res.status(500).json({ message: err.message })
    }
}

export const deleteCategory = async(req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const d = await categoryService.delete(id);
        return res.status(200).json({ message: "Deleted Successfully" });
    }catch(err: any) {
        return res.status(500).json({ message: err.message });
    }
}