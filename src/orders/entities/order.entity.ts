export enum OrderStatus {
  INICIO = 'inicio',
  VALIDACION = 'validacion',
  CONFIRMACION = 'confirmacion',
  LLEGADA = 'llegada',
}

export class Order {
  id: number;
  buyerId: number;
  sellerId: number;
  items: string[]; // en la vida real sería un array de objetos producto-cantidad
  total: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}
