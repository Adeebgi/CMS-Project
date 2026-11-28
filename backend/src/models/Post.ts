import { AutoIncrement, BelongsTo, BelongsToMany, Column, ForeignKey, HasMany, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { User } from "./User.js";
import { Comment } from "./Comment.js";
import { Tag } from "./Tag.js";
import { PostTags } from "./PostTags.js";
import { Category } from "./Category.js";


@Table
export class Post extends Model<Post>{



    @Column({
         type: DataType.STRING,
        allowNull: false
    })
    declare title: string;


    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare content: string;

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

    @ForeignKey(()=>Category)
    @Column({
         type: DataType.INTEGER,
        allowNull: false
    })
    declare categoryId: number;

    @BelongsTo(()=>User)
    declare user: User;

    @BelongsTo(()=>Category)
    declare category: Category;

    @HasMany(()=>Comment)
   declare comments?: Comment[];

    @BelongsToMany(()=>Tag, ()=>PostTags)
    declare tags?: Tag[]; 
}