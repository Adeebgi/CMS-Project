import { Router } from 'express';
import { getCategories } from '../controller/category.controller.js';
import { addCategoryController } from '../controller/category.controller.js';
import { updateCategoryController } from '../controller/category.controller.js';
import { deleteCategoryController } from '../controller/category.controller.js';



const router = Router();
router.get('/', getCategories); // Default route to fetch categories
router.post('/', addCategoryController);
router.put('/', updateCategoryController);
router.delete('/', deleteCategoryController);

export default router;