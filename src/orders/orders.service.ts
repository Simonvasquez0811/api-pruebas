import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order, OrderStatus } from './entities/order.entity';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private idCounter = 1;

  create(dto: CreateOrderDto) {
    const order: Order = {
      id: this.idCounter++,
      ...dto,
      status: OrderStatus.INICIO,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.orders.push(order);
    return order;
  }

  findAll() {
    return this.orders;
  }

  findOne(id: number) {
    const order = this.orders.find(o => o.id === id);
    if (!order) throw new NotFoundException('Pedido no encontrado');
    return order;
  }

  update(id: number, dto: UpdateOrderDto) {
    const order = this.findOne(id);
    Object.assign(order, dto, { updatedAt: new Date() });
    return order;
  }

  remove(id: number) {
    const index = this.orders.findIndex(o => o.id === id);
    if (index === -1) throw new NotFoundException('Pedido no encontrado');
    this.orders.splice(index, 1);
    return { message: `Pedido ${id} eliminado` };
  }

  transition(id: number, action: 'validar' | 'confirmar' | 'llegada') {
    const order = this.findOne(id);

    const validTransitions: Record<OrderStatus, OrderStatus> = {
      [OrderStatus.INICIO]: OrderStatus.VALIDACION,
      [OrderStatus.VALIDACION]: OrderStatus.CONFIRMACION,
      [OrderStatus.CONFIRMACION]: OrderStatus.LLEGADA,
      [OrderStatus.LLEGADA]: OrderStatus.LLEGADA, // terminal
    };

    const next = validTransitions[order.status];
    if (!next || action.toLowerCase() !== next) {
      throw new BadRequestException(
        `No se puede pasar de ${order.status} a ${action}`,
      );
    }

    order.status = next;
    order.updatedAt = new Date();
    return order;
  }
}
