import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Produto } from '../../produto/schemas/produto.schema';
import { Cliente } from '../../cliente/schemas/cliente.schema';
import { Fornecedor } from '../../fornecedor/schemas/fornecedor.schema';

export type PedidoDocument = Pedido & Document;

@Schema()
export class PedidoItem {
  @Prop({ type: Types.ObjectId, ref: 'Produto', required: true })
  produto: Produto | Types.ObjectId;

  @Prop({ required: true })
  quantidade: number;
}

const PedidoItemSchema = SchemaFactory.createForClass(PedidoItem);

@Schema()
export class Pedido {
  @Prop({ required: true })
  data: Date;

  @Prop({ required: true })
  status: string;

  @Prop({ type: Types.ObjectId, ref: 'Cliente', required: true })
  cliente: Cliente | Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Fornecedor', required: true })
  fornecedor: Fornecedor | Types.ObjectId;

  @Prop({ type: [PedidoItemSchema], required: true })
  itens: PedidoItem[];
}

export const PedidoSchema = SchemaFactory.createForClass(Pedido); 