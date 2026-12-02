import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('jogadores')
export class Jogador {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100, unique: true })
  nickname!: string;

  @Column({ type: 'int' })
  idade!: number;

  @Column({ length: 100 })
  jogo_fav!: string;

  @Column({ type: 'int', default: 0 })
  vitorias!: number;

  @Column({ type: 'int', default: 0 })
  derrotas!: number;

  @Column({ length: 100 })
  equipe!: string;

  @Column({ default: true })
  ativo!: boolean;
}