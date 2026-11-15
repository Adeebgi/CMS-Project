import { Post } from "../Database/models/Post.js";
import { Category } from "../Database/models/Category.js";
import { Tag } from "../Database/models/Tag.js";
import { User } from "../Database/models/User.js";
import { PostTags } from "../Database/models/PostTags.js";


export const getAllPosts = ()=>{
    return Post.findAll({
        include:[Category, User, Tag]
    });
}


export const getPostBySlug = (slug: string)=>{
    return Post.findOne({
        where: {
            slug
        }
    });
}


export const addPost = async (title: string, content: string, id: number, userId: number, slug: string)=>{
    const post = new Post();
    post.title = title;
    post.content = content;
    post.id = id;
    post.userId = userId;
    post.slug = slug;

    return post.save();
}

export const getPostById = (id: number)=>{
    return Post.findByPk(id);
}

export const updatePost = async (id: number, title: string, content: string, categoryId: number, slug?: string)=>{
    const post = await getPostById(id);

    if(!post)
        throw new Error("Post not found");

    if(title)
        post.title = title;

    if(content)
        post.content = content;

    if(id)
        post.id = id;

    if(slug)
        post.slug = slug;

    return post.save();
}


export const deletePost = (id: number)=>{
    return Post.destroy({
        where:{
            id
        }
    })
}