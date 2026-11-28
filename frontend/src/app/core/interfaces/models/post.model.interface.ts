import { IUser } from "./user.model.interface";

export interface IPost{

    id:number,
    title:string; 
    content:string, 
    slug:string,
    userId: number,
    user: IUser
    createdAt: string,
    updatedAt: string



}