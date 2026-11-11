import { Router } from 'express';
import { getTagsController } from '../controller/tag.controller.js';
import { addTagController } from '../controller/tag.controller.js';
import { updateTagController } from '../controller/tag.controller.js';
import { deleteTagController } from '../controller/tag.controller.js';



const router = Router();

router.get('/', getTagsController);
router.post('/', addTagController);
router.put('/', updateTagController);
router.delete('/', deleteTagController);

export default router;

