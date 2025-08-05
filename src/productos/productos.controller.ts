import { Controller, Get, Post, Body } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Producto } from './producto.model';

@Controller('productos') // ← esto define la ruta /productos
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Get()
  getAll() {
    return this.productosService.getProductos();
  }

  @Post()
  create(@Body() producto: { nombre: string; precio: number }) {
    return this.productosService.createProducto(producto);
  }

}
