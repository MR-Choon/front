import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Console from './components/Console';
import PlayerList from './components/PlayerList';
import Settings from './components/Settings';
import { ServerStats, LogEntry, Player } from './types';

/**
 * 메인 애플리케이션 컴포넌트: 전체 레이아웃과 상태 관리를 담당합니다.
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // 더미 플레이어 데이터
  const [players] = useState<Player[]>([
    { id: '1', name: 'Steve_Craft', uuid: '550e8400-e29b-41d4-a716-446655440000', rank: 'Admin', joinedAt: '2023-10-12', location: 'Spawn', isOnline: true, avatarUrl: 'https://picsum.photos/seed/steve/64/64' },
    { id: '2', name: 'Alex_Architect', uuid: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', rank: 'Moderator', joinedAt: '2023-11-05', location: 'Creative Zone', isOnline: true, avatarUrl: 'https://picsum.photos/seed/alex/64/64' },
    { id: '3', name: 'Miner_Joe', uuid: '8da7b810-9dad-11d1-80b4-00c04fd430c8', rank: 'Player', joinedAt: '2024-01-20', location: 'Deep Caves', isOnline: false, avatarUrl: 'https://picsum.photos/seed/joe/64/64' },
    { id: '4', name: 'Redstone_Pro', uuid: '9da7b810-9dad-11d1-80b4-00c04fd430c8', rank: 'Player', joinedAt: '2024-02-15', location: 'Redstone Lab', isOnline: true, avatarUrl: 'https://picsum.photos/seed/red/64/64' },
    { id: '5', name: 'Builder_Bob', uuid: 'ada7b810-9dad-11d1-80b4-00c04fd430c8', rank: 'Player', joinedAt: '2024-03-01', location: 'Main City', isOnline: false, avatarUrl: 'https://picsum.photos/seed/bob/64/64' },
  ]);

  // 더미 서버 통계 데이터
  const [stats] = useState<ServerStats>({
    cpuUsage: 12,
    ramUsage: 4.2,
    ramTotal: 8.0,
    diskUsage: 24,
    diskTotal: 128,
    onlinePlayers: 24,
    maxPlayers: 100,
    uptime: '14d 06h 22m',
    tps: 19.95
  });

  // 더미 로그 데이터
  const [logs] = useState<LogEntry[]>([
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

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* 왼쪽 사이드바 네비게이션 */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* 메인 콘텐츠 영역 */}
      <div className="ml-64 flex flex-col min-h-screen">
        {/* 상단 툴바 */}
        <Header stats={stats} />
        
        {/* 탭에 따른 콘텐츠 렌더링 */}
        <main className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && <Dashboard stats={stats} recentLogs={logs} />}
          {activeTab === 'console' && <Console logs={logs} stats={stats} />}
          {activeTab === 'players' && <PlayerList players={players} />}
          {activeTab === 'settings' && <Settings />}
          
          {/* 다른 탭들은 현재 플레이스홀더로 처리 */}
          {activeTab === 'plugins' && (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] opacity-20 font-headline">
              <h2 className="text-6xl font-black uppercase tracking-tighter">{activeTab}</h2>
              <p className="text-sm font-bold uppercase tracking-widest mt-4">준비 중인 기능입니다.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
