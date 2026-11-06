import {Router, type Request,type Response } from 'express';
import { Category } from '../Database/models/Category.js';
import { getAllCategories } from '../services/category.service.js';



export const getCategories = async (req: Request, res: Response) => {

    const categories = await getAllCategories();
    res.json(categories);
};
