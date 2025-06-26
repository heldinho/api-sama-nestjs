import { ApiProperty } from '@nestjs/swagger';

export class CreateClienteDto {
  @ApiProperty({ description: 'Nome do cliente', example: 'João Silva' })
  nome: string;

  @ApiProperty({ description: 'Contato do cliente', example: '(11) 99999-9999', required: false })
  contato?: string;

  @ApiProperty({ description: 'Endereço do cliente', example: 'Rua das Flores, 123', required: false })
  endereco?: string;
} 