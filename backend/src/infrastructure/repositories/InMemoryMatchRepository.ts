import { MatchEntity } from '../../domain/entities/Match';
import { IMatchRepository } from '../../domain/ports/MatchRepository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class InMemoryMatchRepository implements IMatchRepository {
  private matches = new Map<string, MatchEntity>();

  async save(match: MatchEntity): Promise<MatchEntity> {
    this.matches.set(match.id, match);
    return match;
  }

  async findById(id: string): Promise<MatchEntity | null> {
    return this.matches.get(id) || null;
  }

  async findAll(): Promise<MatchEntity[]> {
    return Array.from(this.matches.values());
  }

  async update(match: MatchEntity): Promise<MatchEntity> {
    this.matches.set(match.id, match);
    return match;
  }

  async delete(id: string): Promise<void> {
    this.matches.delete(id);
  }
}
