/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// 서버 상태 타입 정의
export type ServerStatus = 'online' | 'offline' | 'starting' | 'stopping';

// 플레이어 정보 타입 정의
export interface Player {
  id?: string;
  name: string;
  uuid?: string;
  rank?: 'Admin' | 'Moderator' | 'Player';
  joinedAt?: string;
  location?: string;
  isOnline?: boolean;
  avatarUrl?: string;
  playTime?: number;
  walkDist?: number;
  deaths?: number;
  lastSeen?: string;
}

// 서버 로그 타입 정의
export interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'CHAT';
  message: string;
}

// 서버 리소스 통계 타입 정의
export interface ServerStats {
  serverName: string;
  cpuUsage: number;
  ramUsage: number;
  ramTotal: number;
  diskUsage: number;
  diskTotal: number;
  onlinePlayers: number;
  maxPlayers: number;
  uptime: string;
  tps: number;
}
