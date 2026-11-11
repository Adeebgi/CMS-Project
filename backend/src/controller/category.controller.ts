import {Router, type Request,type Response } from 'express';
import { deleteCategory, getAllCategories } from '../services/category.service.js';
import { addCategory } from '../services/category.service.js';
import { getCategoryBySlug } from '../services/category.service.js';
import { generateSlug } from '../shared/general.util.js';
import {z} from 'zod';  
import { getCategoryById } from '../services/category.service.js';
import { updateCategory } from '../services/category.service.js';


export const getCategories = async (req: Request, res: Response) => {

    const categories = await getAllCategories();
    res.json(categories);
}

export const addCategoryController = async (req: Request, res: Response) =>{
    const schema = z.object({
        name: z.string()
    });

    const schemaValidator = schema.safeParse(req.body);
    if(!schemaValidator.success){
        return res.status(400).json({message: 'Invalid data', errors: schemaValidator.error})
    }

    const {name , description} = req.body;
    const userId = 1;
    let slug = generateSlug(name);

    const categoryBySlug = await getCategoryBySlug(slug);

    if(categoryBySlug){
        slug = generateSlug(name, true);
    }
   
    const category = await addCategory({name, userId, description, slug});
    res.json(category)
}




export const updateCategoryController = async (req: Request, res: Response) => {
    const schema = z.object({
        name: z.string(),
        description: z.string()
    });

    const schemaValidator = schema.safeParse(req.body);
    if (!schemaValidator.success) {
        return res.status(400).json({ message: 'Invalid data', errors: schemaValidator.error });
    }

    const { name, id, description } = req.body;

    let slug = generateSlug(name);

    const categoryBySlug = await getCategoryBySlug(slug);

    if (categoryBySlug) {
        res.status(400).json({message: 'Category already exists', errors: []});
    }

     // check if category exist by the given id
    let dbCategory = await getCategoryById(id);

    if(!dbCategory){
        res.status(404).json({message: 'Category not found'})
    }
    //update category
    let category = await updateCategory({ id, name, description, slug });
    res.json(category);
}


export const deleteCategoryController = async (req: Request, res: Response) => {
    const { id } = req.body;

    // Check if category exists
    const category = await getCategoryById(Number(id));
    if (!category) {
        return res.status(404).json({ message: 'Category not found' });
    }
    

    await deleteCategory(Number(id));
    res.json({ message: 'Category deleted successfully' });

    return deleteCategoryController;
};
