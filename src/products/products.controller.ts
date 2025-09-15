import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('products')
@UseGuards(AuthGuard('jwt'), RolesGuard) // 🔒 todos los endpoints requieren JWT + roles
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // 👉 Solo admin y vendedor pueden crear
  @Roles('admin', 'vendedor')
  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  // 👉 Todos los roles pueden ver productos
  @Get()
  findAll(@Query() query: any) {
    return this.productsService.findAll(query);
  }

  // 👉 Todos pueden ver un producto
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  // 👉 Solo admin y vendedor pueden actualizar
  @Roles('admin', 'vendedor')
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }

  // 👉 Solo admin puede eliminar (soft delete)
  @Roles('admin')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}

