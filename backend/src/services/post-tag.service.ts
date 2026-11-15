 import { PostTags } from "../Database/models/PostTags.js"; 


export const addPostTags = async (postId: number, tagIds: number[])=>{
    const data: any = tagIds.map((tagId)=>({
        postId,
        tagId
    }))
    return await PostTags.bulkCreate(data);
}