import { Router } from 'express';
import { getCategories } from '../controller/category.controller.js';



const router = Router();
router.get('/', getCategories); // Default route to fetch categories
//router.post('/', addCategory);

export default router;