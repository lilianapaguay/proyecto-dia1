import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Producto } from './producto.model';

@Injectable()
export class ProductosService {
  constructor(
    @InjectModel(Producto)
    private productoModel: typeof Producto,
  ) {}

  async getProductos(): Promise<Producto[]> {
    return this.productoModel.findAll();
  }

async createProducto(data: { nombre: string; precio: number }): Promise<Producto> {
  return this.productoModel.create(data);
}

}
