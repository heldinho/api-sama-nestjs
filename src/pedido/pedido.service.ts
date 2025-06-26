import { Injectable } from '@nestjs/common';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { UpdatePedidoDto } from './dto/update-pedido.dto';

@Injectable()
export class PedidoService {
  create(createPedidoDto: CreatePedidoDto) {
    // Implementação
  }

  findAll() {
    // Implementação
  }

  findOne(id: string) {
    // Implementação
  }

  update(id: string, updatePedidoDto: UpdatePedidoDto) {
    // Implementação
  }

  remove(id: string) {
    // Implementação
  }
} 