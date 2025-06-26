import { PedidoItemDto } from './pedido-item.dto';

export class UpdatePedidoDto {
  data?: Date;
  status?: string;
  cliente?: string;
  fornecedor?: string;
  itens?: PedidoItemDto[];
} 