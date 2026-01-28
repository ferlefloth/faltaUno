import { MatchEntity } from '../entities/Match';

export interface IMatchRepository {
  save(match: MatchEntity): Promise<MatchEntity>;
  findById(id: string): Promise<MatchEntity | null>;
  findAll(): Promise<MatchEntity[]>;
  update(match: MatchEntity): Promise<MatchEntity>;
  delete(id: string): Promise<void>;
}
