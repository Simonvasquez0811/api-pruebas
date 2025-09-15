export enum UserRole {
  ADMIN = 'admin',
  VENDEDOR = 'vendedor',
  COMPRADOR = 'comprador',
  CONSULTOR = 'consultor',
}

export class User {
  id: number;
  username: string;
  password: string; // en producción va encriptada con bcrypt
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}
