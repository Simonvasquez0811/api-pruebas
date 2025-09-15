import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('orders')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // 👉 Solo comprador puede crear pedidos
  @Roles('comprador')
  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  // 👉 Admin y consultor pueden ver todos los pedidos
  @Roles('admin', 'consultor')
  @Get()
  findAll() {
    return this.ordersService.findAll();
  }

  // 👉 Todos los roles autenticados pueden ver pedidos, 
  // pero luego en el service puedes filtrar por userId si es comprador
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(+id);
  }

  // 👉 Solo admin puede actualizar (ejemplo fuerza cambios)
  @Roles('admin')
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return this.ordersService.update(+id, updateOrderDto);
  }

  // 👉 Solo admin puede borrar (aunque lo tuyo es soft delete en products)
  @Roles('admin')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ordersService.remove(+id);
  }

  // 👉 Solo vendedor y admin pueden hacer transiciones
  @Roles('vendedor', 'admin')
  @Post(':id/transitions')
  transition(@Param('id') id: string, @Body() body: { action: string }) {
    return this.ordersService.transition(+id, body.action as any);
  }
}
