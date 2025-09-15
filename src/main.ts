import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Activa validación global
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // elimina propiedades que no estén en el DTO
    forbidNonWhitelisted: true, // lanza error si llegan props no esperadas
    transform: true, // convierte tipos (ej: string a number)
  }));

  await app.listen(3000);
}
bootstrap();
