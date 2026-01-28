import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import './App.css';

interface Player {
  id: string;
  name: string;
  teamId: string;
}

interface Match {
  id: string;
  name: string;
  teamA: Player[];
  teamB: Player[];
  createdAt: Date;
}

export default function App() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [matchName, setMatchName] = useState('');
  const [playerName, setPlayerName] = useState('');

  useEffect(() => {
    const newSocket = io('http://localhost:3001');

    newSocket.on('match_created', (match: Match) => {
      setMatches((prev) => [...prev, match]);
    });

    newSocket.on('match_updated', (updatedMatch: Match) => {
      setMatches((prev) =>
        prev.map((m) => (m.id === updatedMatch.id ? updatedMatch : m)),
      );
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  const createMatch = () => {
    if (matchName.trim() && socket) {
      socket.emit('create_match', { name: matchName });
      setMatchName('');
    }
  };

  const addPlayer = (matchId: string, team: 'A' | 'B') => {
    if (playerName.trim() && socket) {
      socket.emit('add_player', { matchId, playerName, team });
      setPlayerName('');
    }
  };

  const removePlayer = (matchId: string, playerId: string, team: 'A' | 'B') => {
    if (socket) {
      socket.emit('remove_player', { matchId, playerId, team });
    }
  };

  return (
    <div className="container">
      <h1>Gestor de Partidos de Fútbol</h1>

      <div className="create-section">
        <input
          type="text"
          placeholder="Nombre del partido"
          value={matchName}
          onChange={(e) => setMatchName(e.target.value)}
        />
        <button onClick={createMatch}>Crear Partido</button>
      </div>

      <div className="matches-list">
        {matches.map((match) => (
          <div key={match.id} className="match-block">
            <h2>{match.name}</h2>

            <div className="teams-container">
              <div className="team team-a">
                <h3>Equipo A ({match.teamA.length}/10)</h3>
                <ul>
                  {match.teamA.map((player) => (
                    <li key={player.id}>
                      {player.name}
                      <button
                        onClick={() => removePlayer(match.id, player.id, 'A')}
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
                {match.teamA.length < 10 && (
                  <div className="add-player">
                    <input
                      type="text"
                      placeholder="Nombre del jugador"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                    />
                    <button onClick={() => addPlayer(match.id, 'A')}>+</button>
                  </div>
                )}
              </div>

              <div className="team team-b">
                <h3>Equipo B ({match.teamB.length}/10)</h3>
                <ul>
                  {match.teamB.map((player) => (
                    <li key={player.id}>
                      {player.name}
                      <button
                        onClick={() => removePlayer(match.id, player.id, 'B')}
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
                {match.teamB.length < 10 && (
                  <div className="add-player">
                    <input
                      type="text"
                      placeholder="Nombre del jugador"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                    />
                    <button onClick={() => addPlayer(match.id, 'B')}>+</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
