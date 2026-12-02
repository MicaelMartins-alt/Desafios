import { Module } from '@nestjs/common';
import { TorneiosService } from './torneios.service.js';
import { TorneiosController } from './torneios.controller.js';

@Module({
  providers: [TorneiosService],
  controllers: [TorneiosController]
})
export class TorneiosModule {}
