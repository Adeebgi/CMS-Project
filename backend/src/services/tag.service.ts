
import { get } from 'node:http';
import { Tag } from '../Database/models/Tag.js';


export const getAllTags = () => {
  return Tag.findAll();
};

export const addTag = (name:string, userId: number, slug: string) => {

    const tag = new Tag();
    tag.name = name;
    tag.userId = userId;
    tag.slug = slug;
    return tag.save();
 
}

export const updateTag = async ({ id, name, slug }: { id: number, name: string, slug: string }) => {
    const tag = await Tag.findByPk(id);
    if (!tag) throw new Error('Tag not found');
    tag.name = name;
    tag.slug = slug;
    return await tag.save();
};


export const deleteTag = async (id: number) => {
    const tag = await Tag.findByPk(id);
    if (!tag) throw new Error('Tag not found');
    return await tag.destroy();
};

export const getTagBySlug = (slug: string) => {
  return Tag.findOne({ where: { slug } });

};

export const getTagById = async (id: number) => {
    return await Tag.findByPk(id);
}
