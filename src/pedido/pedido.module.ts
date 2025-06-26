import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PedidoController } from './pedido.controller';
import { PedidoService } from './pedido.service';
import { Pedido, PedidoSchema } from './schemas/pedido.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Pedido.name, schema: PedidoSchema }])],
  controllers: [PedidoController],
  providers: [PedidoService],
})
export class PedidoModule {} 