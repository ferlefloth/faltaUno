import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Injectable, Inject } from '@nestjs/common';
import { Socket } from 'socket.io';
import { CreateMatchUseCase } from '../../application/usecases/CreateMatchUseCase';
import { AddPlayerToMatchUseCase } from '../../application/usecases/AddPlayerToMatchUseCase';
import { RemovePlayerFromMatchUseCase } from '../../application/usecases/RemovePlayerFromMatchUseCase';
import { IMatchRepository } from '../../domain/ports/MatchRepository';
import { PlayerEntity } from '../../domain/entities/Player';
import { Server } from 'socket.io';

@Injectable()
@WebSocketGateway({ cors: { origin: '*' } })
export class MatchGateway {
  @WebSocketServer()
  server!: Server;

  constructor(
    private createMatchUseCase: CreateMatchUseCase,
    private addPlayerUseCase: AddPlayerToMatchUseCase,
    private removePlayerUseCase: RemovePlayerFromMatchUseCase,
    @Inject('IMatchRepository') private matchRepository: any,
  ) {}

  @SubscribeMessage('create_match')
  async handleCreateMatch(
    @MessageBody() data: { name: string },
    @ConnectedSocket() client: Socket,
  ) {
    const match = await this.createMatchUseCase.execute(data.name);
    this.server.emit('match_created', match);
  }

  @SubscribeMessage('add_player')
  async handleAddPlayer(
    @MessageBody()
    data: {
      matchId: string;
      playerName: string;
      team: 'A' | 'B';
    },
  ) {
    const player = new PlayerEntity(
      Date.now().toString(),
      data.playerName,
      data.team,
    );
    await this.addPlayerUseCase.execute(data.matchId, player, data.team);

    const updatedMatch = await this.matchRepository.findById(data.matchId);
    this.server.emit('match_updated', updatedMatch);
  }

  @SubscribeMessage('remove_player')
  async handleRemovePlayer(
    @MessageBody()
    data: { matchId: string; playerId: string; team: 'A' | 'B' },
  ) {
    await this.removePlayerUseCase.execute(
      data.matchId,
      data.playerId,
      data.team,
    );

    const updatedMatch = await this.matchRepository.findById(data.matchId);
    this.server.emit('match_updated', updatedMatch);
  }

  @SubscribeMessage('get_matches')
  async handleGetMatches() {
    const matches = await this.matchRepository.findAll();
    return matches;
  }
}
