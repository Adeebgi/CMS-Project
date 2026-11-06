import { Category } from '../Database/models/Category.js';


//all the services and business logic should stay on the services

export async function getAllCategories() {

        const categories = await Category.findAll(); // select * from catagory - execute select query

    return categories;
}
