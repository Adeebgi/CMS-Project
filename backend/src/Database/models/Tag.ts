import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { BelongsToMany } from 'sequelize-typescript';
import { Post } from './Post.js'; 
import { Comment } from './Comment.js';
import { PostTags } from './PostTags.js';


@Table({
  tableName: 'Tag',
  timestamps: true
})
export class Tag extends Model<Tag> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true
  })
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare name: string;


  @BelongsToMany(() => Post, () => PostTags)
  declare posts: Post[];    
}
