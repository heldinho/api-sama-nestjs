import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProdutoDocument = Produto & Document;

@Schema()
export class Produto {
  @Prop({ required: true })
  nome: string;

  @Prop()
  descricao: string;

  @Prop()
  cor: string;

  @Prop()
  tamanho: string;

  @Prop({ required: true })
  precoUnitario: number;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto); 