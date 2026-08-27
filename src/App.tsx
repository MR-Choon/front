import React, { useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Console from './components/Console';
import PlayerList from './components/PlayerList';
import { LogEntry, Player, ServerStats } from './types';

const parsePlayerNamesFromListResponse = (response: string) => {
  const match = response.match(/There are\s+(\d+)\s+of a max of\s+(\d+)\s+players online:\s*(.*)$/i);
  if (!match) return null;

  const onlinePlayers = Number.parseInt(match[1], 10);
  const maxPlayers = Number.parseInt(match[2], 10);
  const playerNames = match[3]
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean);

  return { onlinePlayers, maxPlayers, playerNames };
};

const normalizeServerResponse = (response: string) =>
  response
    .replace(/\u001B\[[0-9;]*m/g, '')
    .replace(/§[0-9A-FK-ORa-fk-or]/g, '')
    .trim();

const parseScoreboardGetResponse = (response: string) => {
  const normalized = normalizeServerResponse(response);
  const match = normalized.match(/(?:^|\n|\r)([^\r\n]+?)\s+has\s+(\d+)\s+\[([^\]]+)\]/i);
  if (!match) return null;

  return {
    playerName: match[1].trim(),
    value: Number.parseInt(match[2], 10),
    objective: match[3].trim(),
  };
};

/**
 * 메인 애플리케이션 컴포넌트: 전체 레이아웃과 상태 관리를 담당합니다.
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const configuredBackendUrl = (import.meta.env.VITE_BACKEND_URL as string | undefined)?.trim();
  const backendUrl = configuredBackendUrl || (import.meta.env.DEV ? 'http://121.131.126.66:3000' : '');

  const [players, setPlayers] = useState<Player[]>([]);
  const [stats, setStats] = useState<ServerStats>({
    serverName: 'Minecraft Server',
    cpuUsage: 0,
    ramUsage: 0,
    ramTotal: 0,
    diskUsage: 0,
    diskTotal: 0,
    onlinePlayers: 0,
    maxPlayers: 20,
    uptime: '0d 00h 00m',
    tps: 20,
  });
  const [logs, setLogs] = useState<LogEntry[]>([
    { timestamp: '14:02:01', level: 'INFO', message: 'Starting minecraft server version 1.20.1' },
    { timestamp: '14:02:03', level: 'INFO', message: 'Loading properties...' },
    { timestamp: '14:02:05', level: 'INFO', message: 'Default game type: SURVIVAL' },
    { timestamp: '14:02:10', level: 'WARN', message: "Plugin 'EssentialsX' is outdated. Update available: v2.21.0" },
    { timestamp: '14:02:15', level: 'INFO', message: 'Generating keypair...' },
    { timestamp: '14:02:22', level: 'INFO', message: 'Preparing level "world"' },
    { timestamp: '14:02:45', level: 'INFO', message: 'Done (23.412s)! For help, type "help"' },
    { timestamp: '14:05:12', level: 'INFO', message: 'User Steve_Craft joined the game' },
    { timestamp: '14:05:30', level: 'CHAT', message: '<Steve_Craft> Hello world! Anyone online?' },
    { timestamp: '14:06:01', level: 'INFO', message: 'User Alex_Architect joined the game' },
    { timestamp: '14:08:44', level: 'ERROR', message: 'Failed to save chunk [24, -12] - Access Denied' },
    { timestamp: '14:09:00', level: 'INFO', message: 'Command executed by Alex_Architect: /gamemode creative' },
  ]);

  const socketRef = useRef<any>(null);
  const autoRefreshIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const playerStateRef = useRef<Map<string, Player>>(new Map());
  const isUserRefreshRef = useRef<boolean>(false);

  const syncPlayerState = (nextPlayers: Player[]) => {
    const nextMap = new Map<string, Player>(nextPlayers.map((player) => [player.name, player]));
    playerStateRef.current = nextMap;
    setPlayers(Array.from(nextMap.values()));
  };

  useEffect(() => {
    (async () => {
      if (!backendUrl) {
        const entry: LogEntry = {
          timestamp: new Date().toLocaleTimeString(),
          level: 'ERROR',
          message: 'VITE_BACKEND_URL is missing. Configure it in Netlify Environment Variables.',
        };
        setLogs((previousLogs) => [entry, ...previousLogs].slice(0, 200));
        return;
      }

      if (typeof window !== 'undefined' && window.location.protocol === 'https:' && backendUrl.startsWith('http://')) {
        const entry: LogEntry = {
          timestamp: new Date().toLocaleTimeString(),
          level: 'ERROR',
          message: 'Blocked mixed content: HTTPS frontend cannot connect to HTTP backend. Use an HTTPS backend URL.',
        };
        setLogs((previousLogs) => [entry, ...previousLogs].slice(0, 200));
        return;
      }

      try {
        const { io } = await import('socket.io-client');
        const socket = io(backendUrl, { transports: ['websocket', 'polling'] });
        socketRef.current = socket;

        socket.on('connect', () => {
          const entry: LogEntry = {
            timestamp: new Date().toLocaleTimeString(),
            level: 'INFO',
            message: 'Socket connected',
          };
          setLogs((previousLogs) => [entry, ...previousLogs].slice(0, 200));

          socket.emit('send_command', 'list');
          socket.emit('send_command', 'tps');

          if (autoRefreshIntervalRef.current) {
            clearInterval(autoRefreshIntervalRef.current);
          }

          autoRefreshIntervalRef.current = setInterval(() => {
            socket.emit('send_command', 'list');
            socket.emit('send_command', 'tps');
          }, 10000);
        });

        socket.on('server_log', (msg: string) => {
          const response = String(msg);

          if (isUserRefreshRef.current) {
            setLogs((previousLogs) => {
              const entry: LogEntry = {
                timestamp: new Date().toLocaleTimeString(),
                level: 'INFO',
                message: response,
              };
              return [...previousLogs.slice(0, 199), entry];
            });
          }

          const listResult = parsePlayerNamesFromListResponse(response);
          if (listResult) {
            setStats((prev) => ({
              ...prev,
              onlinePlayers: listResult.onlinePlayers,
              maxPlayers: listResult.maxPlayers,
            }));

            const nextPlayers = listResult.playerNames.map((playerName) => {
              const current = playerStateRef.current.get(playerName);

              socketRef.current?.emit('send_command', `scoreboard players get ${playerName} PlayTime`);
              socketRef.current?.emit('send_command', `scoreboard players get ${playerName} Deaths`);
              socketRef.current?.emit('send_command', `scoreboard players get ${playerName} WalkDist`);

              return {
                name: playerName,
                playTime: current?.playTime ?? 0,
                walkDist: current?.walkDist ?? 0,
                deaths: current?.deaths ?? 0,
                lastSeen: current?.lastSeen ?? new Date().toISOString(),
              };
            });

            syncPlayerState(nextPlayers);
          }

          const scoreboardResult = parseScoreboardGetResponse(response);
          if (scoreboardResult) {
            const nextPlayers = new Map<string, Player>(playerStateRef.current);
            const currentPlayer = nextPlayers.get(scoreboardResult.playerName) ?? {
              name: scoreboardResult.playerName,
              playTime: 0,
              walkDist: 0,
              deaths: 0,
              lastSeen: new Date().toISOString(),
            };

            const updatedPlayer: Player = {
              ...currentPlayer,
              name: scoreboardResult.playerName,
              lastSeen: new Date().toISOString(),
            };

            if (scoreboardResult.objective === 'PlayTime') {
              updatedPlayer.playTime = Math.floor(scoreboardResult.value / 20);
            }

            if (scoreboardResult.objective === 'Deaths') {
              updatedPlayer.deaths = scoreboardResult.value;
            }

            if (scoreboardResult.objective === 'WalkDist') {
              updatedPlayer.walkDist = scoreboardResult.value;
            }

            nextPlayers.set(scoreboardResult.playerName, updatedPlayer);
            syncPlayerState(Array.from(nextPlayers.values()));
          }

          if (response.includes('tick') || response.includes('TPS')) {
            const match = response.match(/\b([0-9]+(?:\.[0-9]+)?)\s*(?:ms|%)/);
            if (match) {
              let tpsValue = Number.parseFloat(match[1]);
              if (response.includes('tick') && !response.includes('TPS')) {
                tpsValue = Math.max(0, Math.min(20, 1000 / tpsValue / 50));
              }

              setStats((prev) => ({
                ...prev,
                tps: Math.min(20, tpsValue),
              }));
            }
          }
        });

        socket.on('disconnect', () => {
          const entry: LogEntry = {
            timestamp: new Date().toLocaleTimeString(),
            level: 'WARN',
            message: 'Socket disconnected',
          };
          setLogs((previousLogs) => [entry, ...previousLogs].slice(0, 200));

          if (autoRefreshIntervalRef.current) {
            clearInterval(autoRefreshIntervalRef.current);
          }
        });

        socket.on('connect_error', (error: Error) => {
          const entry: LogEntry = {
            timestamp: new Date().toLocaleTimeString(),
            level: 'ERROR',
            message: `Socket connect error: ${error.message}`,
          };
          setLogs((previousLogs) => [entry, ...previousLogs].slice(0, 200));
        });
      } catch (err) {
        console.error('socket.io-client 로드 실패:', err);
      }
    })();

    return () => {
      if (autoRefreshIntervalRef.current) {
        clearInterval(autoRefreshIntervalRef.current);
      }
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [backendUrl]);

  const sendCommand = (cmd: string) => {
    if (socketRef.current && socketRef.current.emit) {
      socketRef.current.emit('send_command', cmd);
    } else {
      console.warn('소켓 미연결 상태에서 명령 전송 시도:', cmd);
    }
  };

  const refreshStats = () => {
    isUserRefreshRef.current = true;
    sendCommand('list');
    sendCommand('tps');
    
    setTimeout(() => {
      isUserRefreshRef.current = false;
    }, 2000);
  };

  const handlePlayerListExtracted = (extractedPlayers: Player[]) => {
    syncPlayerState(extractedPlayers);
  };

  const handleStatsUpdate = (updates: Partial<ServerStats>) => {
    setStats((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="ml-64 flex flex-col min-h-screen">
        <Header stats={stats} onRefresh={refreshStats} />

        <main className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && <Dashboard stats={stats} recentLogs={logs} players={players} onRefresh={refreshStats} />}
          {activeTab === 'console' && (
            <Console
              logs={logs}
              stats={stats}
              onSendCommand={sendCommand}
              onPlayerListExtract={handlePlayerListExtracted}
              onStatsUpdate={handleStatsUpdate}
              onRefresh={refreshStats}
            />
          )}
          {activeTab === 'players' && <PlayerList players={players} />}
        </main>
      </div>
    </div>
  );
}
