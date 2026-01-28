import { Injectable, Inject } from '@nestjs/common';
import { IMatchRepository } from '../../domain/ports/MatchRepository';
import { PlayerEntity } from '../../domain/entities/Player';

@Injectable()
export class AddPlayerToMatchUseCase {
  constructor(
    @Inject('IMatchRepository') private matchRepository: any,
  ) {}

  async execute(
    matchId: string,
    player: PlayerEntity,
    team: 'A' | 'B',
  ): Promise<void> {
    const match = await this.matchRepository.findById(matchId);
    if (!match) throw new Error('Match not found');

    match.addPlayerToTeam(player, team);
    await this.matchRepository.update(match);
  }
}
