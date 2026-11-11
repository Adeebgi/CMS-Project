import {Router, type Request,type Response } from 'express';
import { addTag, getAllTags, updateTag } from '../services/tag.service.js';
import { z } from 'zod';
import { generateSlug } from '../shared/general.util.js';
import { getTagById } from '../services/tag.service.js';
import { getTagBySlug } from '../services/tag.service.js';
import { deleteTag } from '../services/tag.service.js';





export const getTagsController = async (req: Request, res: Response) => {
    const tags = await getAllTags();
    res.json(tags);
};

export const addTagController = async (req: Request, res: Response) => {


const schema = z.object({
        name: z.string()
    });

    const schemaValidator = schema.safeParse(req.body);
    if(!schemaValidator.success){
        return res.status(400).json({message: 'Invalid data', errors: schemaValidator.error})
    }

    const { name } = req.body;

    let slug = generateSlug(name);

    const tagAllreadyExists = await getTagBySlug(slug);
    if(tagAllreadyExists){
        slug = generateSlug(name, true);
        return res.status(409).json({message: 'Tag already exists'});
    }

    const newTag = await addTag(name, 1, slug);
    return res.status(201).json(newTag);

    return addTagController
};

export const updateTagController = async (req: Request, res: Response) => {

    const schema = z.object({
        name: z.string(),
        id: z.number()
    })

    const schemaValidator = schema.safeParse(req.body);

    if(!schemaValidator.success) 
        return res.status(400).json({message: 'Invalid data', errors: schemaValidator.error})


    const {name, id} = req.body;

    let slug = generateSlug(name);
    const tagAlreadyExists = await getTagBySlug(slug);

    if(tagAlreadyExists){
        slug = generateSlug(name, true);
    }
    let tag = await getTagById(id);
    
    // update tag
let updatedTag = await updateTag({ id, name, slug });
res.json(updatedTag);
}

//delete tag
export const deleteTagController = async (req: Request, res: Response) => {

    const schema = z.object({
        id: z.number()
    });

    const schemaValidator = schema.safeParse(req.body);

    if(!schemaValidator.success) return res.status(400).json({message: 'Invalid data', errors: schemaValidator.error})

    const {id} = req.body;
    const tag = await getTagById(id);

    if(!tag) return res.status(404).json({message: 'Tag not found'});

    await deleteTag(id);

    return res.json(tag);






}