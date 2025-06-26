import { PedidoItemDto } from './pedido-item.dto';

export class CreatePedidoDto {
  data: Date;
  status: string;
  cliente: string; // ID do cliente
  fornecedor: string; // ID do fornecedor
  itens: PedidoItemDto[];
} 