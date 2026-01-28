import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class RemovePlayerFromMatchUseCase {
  constructor(
    @Inject('IMatchRepository') private matchRepository: any,
  ) {}

  async execute(
    matchId: string,
    playerId: string,
    team: 'A' | 'B',
  ): Promise<void> {
    const match = await this.matchRepository.findById(matchId);
    if (!match) throw new Error('Match not found');

    match.removePlayerFromTeam(playerId, team);
    await this.matchRepository.update(match);
  }
}
