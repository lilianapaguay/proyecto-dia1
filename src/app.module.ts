import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductosModule } from './productos/productos.module';
import { Producto } from './productos/producto.model';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',  // tu contraseña
      database: 'test_db',  // asegúrate de que exista
      autoLoadModels: true,
      synchronize: true,
    }),
    ProductosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
}) 
export class AppModule {}
