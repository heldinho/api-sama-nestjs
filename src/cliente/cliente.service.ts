import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { Cliente, ClienteDocument } from './schemas/cliente.schema';

@Injectable()
export class ClienteService {
  constructor(
    @InjectModel(Cliente.name)
    private readonly clienteModel: Model<ClienteDocument>,
  ) {}

  create(createClienteDto: CreateClienteDto) {
    const createdCliente = new this.clienteModel(createClienteDto);
    return createdCliente.save();
  }

  findAll() {
    return this.clienteModel.find().exec();
  }

  findOne(id: string) {
    return this.clienteModel.findById(id).exec();
  }

  update(id: string, updateClienteDto: UpdateClienteDto) {
    return this.clienteModel.findByIdAndUpdate(id, updateClienteDto, { new: true }).exec();
  }

  remove(id: string) {
    return this.clienteModel.findByIdAndDelete(id).exec();
  }
} 