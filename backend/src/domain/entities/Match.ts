import { PlayerEntity } from './Player';

export interface Match {
  id: string;
  name: string;
  teamA: PlayerEntity[];
  teamB: PlayerEntity[];
  createdAt: Date;
}

export class MatchEntity implements Match {
  id: string;
  name: string;
  teamA: PlayerEntity[];
  teamB: PlayerEntity[];
  createdAt: Date;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.teamA = [];
    this.teamB = [];
    this.createdAt = new Date();
  }

  addPlayerToTeam(player: PlayerEntity, team: 'A' | 'B'): void {
    if (team === 'A' && this.teamA.length < 10) {
      this.teamA.push(player);
    } else if (team === 'B' && this.teamB.length < 10) {
      this.teamB.push(player);
    }
  }

  removePlayerFromTeam(playerId: string, team: 'A' | 'B'): void {
    if (team === 'A') {
      this.teamA = this.teamA.filter(p => p.id !== playerId);
    } else {
      this.teamB = this.teamB.filter(p => p.id !== playerId);
    }
  }

  isFull(): boolean {
    return this.teamA.length === 10 && this.teamB.length === 10;
  }
}
