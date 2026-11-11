import { Category } from '../Database/models/Category.js';


//all the services and business logic should stay on the services

export async function getAllCategories() {

        const categories = await Category.findAll(); // select * from catagory - execute select query

    return categories;
}

export async function addCategory({ name, userId, description, slug }: { name: string, userId: number, description: string, slug: string }) {
    const category = new Category();
    category.name = name;
    category.userId = userId;
    category.slug = slug;
    category.description = description;

    await category.save(); // Save the new category to the database

    return category;
}
export async function getCategoryBySlug(slug: string) {
    const category = await Category.findOne({ where: { slug } });
    return category;
   
}

export async function updateCategory({ id, name, description, slug }: { id: number, name: string, description: string, slug: string }) {
    const category = await Category.findByPk(id);
    if (!category) throw new Error('Category not found');

    category.name = name;
    category.slug = slug;
    category.description = description;

    await category.save(); // Save the updated category to the database

    return category;
}

export async function getCategoryById(id: number) {
    const category = await Category.findByPk(id);
    return category;
}


export async function deleteCategory(id: number) {
    const category = await Category.findByPk(id);
    if (!category) throw new Error('Category not found');

    await category.destroy();
    return category;

   return deleteCategory;
}   

export default getCategoryBySlug;
