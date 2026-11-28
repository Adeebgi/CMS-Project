import { BelongsTo, Column, ForeignKey, HasMany, Model, Table, DataType } from "sequelize-typescript";
import { User } from "./User.js";
import { Post } from "./Post.js";


@Table
export class Category extends Model<Category>{


    @Column({
         type: DataType.STRING,
        allowNull: false
    })
  declare name: string;

    @Column({
         type: DataType.STRING,
        allowNull: false,
        unique: true
    })
   declare slug: string;


    @ForeignKey(()=>User)
    @Column({
         type: DataType.INTEGER,
        allowNull: false
    })
   declare userId: number;

    @BelongsTo(()=>User)
    declare user: User;

    @HasMany(()=>Post)
   declare posts?: Post[];
}
