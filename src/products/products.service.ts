import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  private products: Product[] = [];
  private idCounter = 1;

  create(dto: CreateProductDto) {
    const product: Product = {
      id: this.idCounter++,
      ...dto,
      isActive: dto.isActive ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.products.push(product);
    return product;
  }

findAll(query?: { q?: string; category?: string; price_min?: string; price_max?: string }) {
  let results = this.products.filter(p => p.isActive);

  if (query?.q) {
    results = results.filter(p =>
      p.name.toLowerCase().includes(query.q!.toLowerCase()),
    );
  }

  if (query?.category) {
    results = results.filter(p => p.category === query.category);
  }

  if (query?.price_min) {
    const min = Number(query.price_min);
    results = results.filter(p => p.price >= min);
  }

  if (query?.price_max) {
    const max = Number(query.price_max);
    results = results.filter(p => p.price <= max);
  }

  return results;
}


  findOne(id: number) {
    const product = this.products.find(p => p.id === id);
    if (!product) throw new NotFoundException('Producto no encontrado');
    return product;
  }

  update(id: number, dto: UpdateProductDto) {
    const product = this.findOne(id);
    Object.assign(product, dto, { updatedAt: new Date() });
    return product;
  }

  remove(id: number) {
    const product = this.findOne(id);
    product.isActive = false; // Soft delete
    product.updatedAt = new Date();
    return { message: `Producto ${id} desactivado` };
  }
}
