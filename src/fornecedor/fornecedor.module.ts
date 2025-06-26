import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FornecedorController } from './fornecedor.controller';
import { FornecedorService } from './fornecedor.service';
import { Fornecedor, FornecedorSchema } from './schemas/fornecedor.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Fornecedor.name, schema: FornecedorSchema }])],
  controllers: [FornecedorController],
  providers: [FornecedorService],
})
export class FornecedorModule {} 