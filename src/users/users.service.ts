import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserRole } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idCounter = 1;

  async create(dto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user: User = {
      id: this.idCounter++,
      username: dto.username,
      password: hashedPassword,
      role: dto.role,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.push(user);
    return { ...user, password: undefined }; // no devolver password
  }

  findAll() {
    return this.users.map(u => ({ ...u, password: undefined }));
  }

  findOne(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return { ...user, password: undefined };
  }

  async update(id: number, dto: UpdateUserDto) {
    const user = this.users.find(u => u.id === id);
    if (!user) throw new NotFoundException('Usuario no encontrado');

    if (dto.password) {
      dto.password = await bcrypt.hash(dto.password, 10);
    }

    Object.assign(user, dto, { updatedAt: new Date() });
    return { ...user, password: undefined };
  }

  remove(id: number) {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new NotFoundException('Usuario no encontrado');
    this.users.splice(index, 1);
    return { message: `Usuario ${id} eliminado` };
  }

  // Extra: usado por AuthService
  findByUsername(username: string): User | undefined {
    return this.users.find(u => u.username === username);
  }
}
