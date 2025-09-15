import { IsNotEmpty, IsNumber, IsArray } from 'class-validator';

export class CreateOrderDto {
  @IsNumber()
  buyerId: number;

  @IsNumber()
  sellerId: number;

  @IsArray()
  items: string[];

  @IsNumber()
  total: number;
}
