import { Module } from '@nestjs/common';
import { MatchGateway } from './infrastructure/websocket/MatchGateway';
import { CreateMatchUseCase } from './application/usecases/CreateMatchUseCase';
import { AddPlayerToMatchUseCase } from './application/usecases/AddPlayerToMatchUseCase';
import { RemovePlayerFromMatchUseCase } from './application/usecases/RemovePlayerFromMatchUseCase';
import { InMemoryMatchRepository } from './infrastructure/repositories/InMemoryMatchRepository';

@Module({
  providers: [
    MatchGateway,
    CreateMatchUseCase,
    AddPlayerToMatchUseCase,
    RemovePlayerFromMatchUseCase,
    {
      provide: 'IMatchRepository',
      useClass: InMemoryMatchRepository,
    },
  ],
  exports: [MatchGateway],
})
export class MatchModule {}
