import { MatchEntity } from '../../domain/entities/Match';
import { IMatchRepository } from '../../domain/ports/MatchRepository';
import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class CreateMatchUseCase {
  constructor(
    @Inject('IMatchRepository') private matchRepository: IMatchRepository,
  ) {}

  async execute(name: string): Promise<MatchEntity> {
    const id = this.generateId();
    const match = new MatchEntity(id, name);
    return this.matchRepository.save(match);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
