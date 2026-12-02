import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { JogadoresService } from './jogadores.service.js';

@Controller('jogadores')
export class JogadoresController {
  constructor(private readonly jogadoresService: JogadoresService) {}

  @Get()
  listar(@Query('jogo') jogo?: string) {
    return this.jogadoresService.listar(jogo);
  }

  @Get('ranking')
  ranking() {
    return this.jogadoresService.ranking();
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.jogadoresService.buscarPorId(id);
  }

  @Post()
  cadastrar(
    @Body()
    dados: {
      nickname: string;
      idade: number;
      jogo_fav: string;
      vitorias: number;
      derrotas: number;
      equipe: string;
    },
  ) {
    return this.jogadoresService.cadastrar(dados);
  }

  @Put(':id')
  atualizarPut(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    dados: {
      nickname?: string;
      idade?: number;
      jogo_fav?: string;
      vitorias?: number;
      derrotas?: number;
      equipe?: string;
      ativo?: boolean;
    },
  ) {
    return this.jogadoresService.atualizar(id, dados);
  }

  @Patch(':id')
  atualizarPatch(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    dados: {
      nickname?: string;
      idade?: number;
      jogo_fav?: string;
      vitorias?: number;
      derrotas?: number;
      equipe?: string;
      ativo?: boolean;
    },
  ) {
    return this.jogadoresService.atualizar(id, dados);
  }

  @Delete(':id')
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.jogadoresService.remover(id);
  }
}