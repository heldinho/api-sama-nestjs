import { Injectable } from '@nestjs/common';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';

@Injectable()
export class ProdutoService {
  create(createProdutoDto: CreateProdutoDto) {
    // Implementação
  }

  findAll() {
    // Implementação
  }

  findOne(id: string) {
    // Implementação
  }

  update(id: string, updateProdutoDto: UpdateProdutoDto) {
    // Implementação
  }

  remove(id: string) {
    // Implementação
  }
} 