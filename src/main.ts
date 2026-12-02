import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
  });
  await app.listen(process.env.port ?? 3000);
  console.log('API de Arena iniciada!')
  
}
void bootstrap();
