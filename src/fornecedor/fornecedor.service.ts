import { Injectable } from '@nestjs/common';
import { CreateFornecedorDto } from './dto/create-fornecedor.dto';
import { UpdateFornecedorDto } from './dto/update-fornecedor.dto';

@Injectable()
export class FornecedorService {
  create(createFornecedorDto: CreateFornecedorDto) {
    // Implementação
  }

  findAll() {
    // Implementação
  }

  findOne(id: string) {
    // Implementação
  }

  update(id: string, updateFornecedorDto: UpdateFornecedorDto) {
    // Implementação
  }

  remove(id: string) {
    // Implementação
  }
} 