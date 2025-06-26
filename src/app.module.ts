import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FornecedorModule } from './fornecedor/fornecedor.module';
import { ClienteModule } from './cliente/cliente.module';
import { ProdutoModule } from './produto/produto.module';
import { PedidoModule } from './pedido/pedido.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/api-sama-nestjs'),
    FornecedorModule,
    ClienteModule,
    ProdutoModule,
    PedidoModule,
  ],
})
export class AppModule {}
