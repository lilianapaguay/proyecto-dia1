import { Table, Column, Model } from 'sequelize-typescript';

@Table
export class Producto extends Model {
  @Column
  nombre: string;

  @Column
  precio: number;
}
