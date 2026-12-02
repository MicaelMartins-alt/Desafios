import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Jogador } from './Arena/jogador.entity.js';
import { JogadoresModule } from './Arena/jogadores.module.js';
import { JogadorService } from './jogadores/jogador/jogador.service.js';
import { TorneiosModule } from './torneios/torneios.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '12345678',
      database: 'Arena',
      entities: [Jogador],
      synchronize: true,
      logging: true,
    }),
    JogadoresModule,
    TorneiosModule,
  ],
  providers: [JogadorService],
})
export class AppModule {}