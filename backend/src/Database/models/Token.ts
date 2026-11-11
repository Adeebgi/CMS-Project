import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Post } from './Post.js'; 
import { Comment } from './Comment.js';
import { ForeignKey, BelongsToMany, BelongsTo } from 'sequelize-typescript';
import { User } from './User.js';
import { col } from 'sequelize';

@Table({
  tableName: 'Token',
  timestamps: true
})
export class Token extends Model<Token> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true
  })
  declare id: number;


   @Column({
   type: DataType.ENUM('activation', 'reset'),
   allowNull: false
 })
 declare type: 'activation' | 'reset';


  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  declare userId: number;


  @BelongsTo(() => User)
  declare user: User;
}
