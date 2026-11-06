import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'Categories',
  timestamps: true
})
export class Category extends Model <Category> {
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

  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare description: string;
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true
  })
  declare slug: string;

}