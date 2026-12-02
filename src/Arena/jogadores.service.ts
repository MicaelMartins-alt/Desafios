import {
  Injectable,
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Jogador } from './jogador.entity.js';

type DadosCadastro = Pick<
  Jogador,
  'nickname' | 'idade' | 'jogo_fav' | 'vitorias' | 'derrotas' | 'equipe'
>;

type DadosAtualizacao = Partial<
  Pick<
    Jogador,
    'nickname' | 'idade' | 'jogo_fav' | 'vitorias' | 'derrotas' | 'equipe' | 'ativo'
  >
>;

@Injectable()
export class JogadoresService {
  constructor(
    @InjectRepository(Jogador)
    private readonly jogadorRepository: Repository<Jogador>,
  ) {}

  private validarTexto(valor: unknown, campo: string): string {
    if (typeof valor !== 'string' || !valor.trim()) {
      throw new BadRequestException(`${campo} deve ser um texto não vazio`);
    }
    return valor.trim();
  }

  private validarNaoNegativo(valor: unknown, campo: string): void {
    if (typeof valor !== 'number' || valor < 0) {
      throw new BadRequestException(`${campo} não pode ser negativo`);
    }
  }

  listar(jogo?: string): Promise<Jogador[]> {
    if (jogo) {
      return this.jogadorRepository.find({
        where: { jogo_fav: jogo.trim() },
      });
    }
    return this.jogadorRepository.find();
  }

  ranking(): Promise<Jogador[]> {
    return this.jogadorRepository.find({
      order: { vitorias: 'DESC' },
    });
  }

  async buscarPorId(id: number): Promise<Jogador> {
    const jogador = await this.jogadorRepository.findOneBy({ id });

    if (!jogador) {
      throw new NotFoundException('Jogador não encontrado!');
    }

    return jogador;
  }

  async cadastrar(dados: DadosCadastro): Promise<Jogador> {
    const nickname = this.validarTexto(dados?.nickname, 'nickname');
    const jogo_fav = this.validarTexto(dados?.jogo_fav, 'jogo_fav');
    const equipe = this.validarTexto(dados?.equipe, 'equipe');

    this.validarNaoNegativo(dados?.idade, 'Idade');
    this.validarNaoNegativo(dados?.vitorias, 'Vitórias');
    this.validarNaoNegativo(dados?.derrotas, 'Derrotas');

    const existente = await this.jogadorRepository.findOneBy({ nickname });
    if (existente) {
      throw new ConflictException('Nickname já cadastrado!');
    }

    const jogador = this.jogadorRepository.create({
      nickname,
      idade: dados.idade,
      jogo_fav,
      vitorias: dados.vitorias,
      derrotas: dados.derrotas,
      equipe,
    });

    return this.jogadorRepository.save(jogador);
  }

  // Atualizar
  async atualizar(id: number, dados: DadosAtualizacao): Promise<Jogador> {
    if (!dados || Object.keys(dados).length === 0) {
      throw new BadRequestException('Informe os dados para atualização');
    }

    const jogador = await this.buscarPorId(id);

    if (dados.nickname !== undefined) {
      const nicknameLimpo = this.validarTexto(dados.nickname, 'nickname');
      if (nicknameLimpo !== jogador.nickname) {
        const existente = await this.jogadorRepository.findOneBy({
          nickname: nicknameLimpo,
        });
        if (existente) {
          throw new ConflictException('Nickname já cadastrado!');
        }
      }
      jogador.nickname = nicknameLimpo;
    }

    if (dados.idade !== undefined) {
      this.validarNaoNegativo(dados.idade, 'Idade');
      jogador.idade = dados.idade;
    }

    if (dados.jogo_fav !== undefined) {
      jogador.jogo_fav = this.validarTexto(dados.jogo_fav, 'jogo_fav');
    }

    if (dados.vitorias !== undefined) {
      this.validarNaoNegativo(dados.vitorias, 'Vitórias');
      jogador.vitorias = dados.vitorias;
    }

    if (dados.derrotas !== undefined) {
      this.validarNaoNegativo(dados.derrotas, 'Derrotas');
      jogador.derrotas = dados.derrotas;
    }

    if (dados.equipe !== undefined) {
      jogador.equipe = this.validarTexto(dados.equipe, 'equipe');
    }

    if (dados.ativo !== undefined) {
      jogador.ativo = dados.ativo;
    }

    return this.jogadorRepository.save(jogador);
  }

  async remover(id: number) {
    const jogador = await this.buscarPorId(id);
    await this.jogadorRepository.remove(jogador);

    return {
      mensagem: 'Jogador excluído com sucesso',
    };
  }
}