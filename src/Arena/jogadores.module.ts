import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Jogador } from './jogador.entity.js';
import { JogadoresService } from './jogadores.service.js';
import { JogadoresController } from './jogadores.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Jogador])],
  providers: [JogadoresService],
  controllers: [JogadoresController],
})
export class JogadoresModule {}