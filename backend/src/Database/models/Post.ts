import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { BelongsToMany } from 'sequelize-typescript';
import { User } from './User.js';
import { Comment } from './Comment.js';
import { Tag } from './Tag.js';
import { PostTags } from './PostTags.js';

@Table({
  tableName: 'Post',
  timestamps: true
})
export class Post extends Model <Post> {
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
  declare title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false
  })
  declare content: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true
  })
  declare slug: string;
  
  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  declare userId: number;

  //establish one to one relationship
  @BelongsTo(() => User)
  declare user: User;
//establish one to many relationship
  @HasMany(() => Comment)
  declare comments: Comment[];

  //establish many to many relationship
  @BelongsToMany(() => Tag, () => PostTags)
  declare tags: Tag[];
}

