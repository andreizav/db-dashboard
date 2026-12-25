'use client';

import useSWR from 'swr';
import { Database, Cpu, Boxes, FolderOpen, RefreshCw } from 'lucide-react';
import StatusCard from '@/components/StatusCard';
import { useState } from 'react';

interface ServiceStatus {
  online: boolean;
  configured: boolean;
  host?: string;
  latencyMs?: number;
  databasesCount?: number;
  error?: string;
}

interface StatusData {
  postgres: ServiceStatus;
  redis: ServiceStatus;
  qdrant: ServiceStatus;
  projects?: {
    total: number;
    withDb: number;
  };
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function optionalValue(status?: ServiceStatus): string {
  if (status && !status.configured) return 'Not connected';
  return status?.online ? `${status.latencyMs}ms` : 'Offline';
}

export default function Overview() {
  const { data, isLoading, mutate } = useSWR<StatusData>('/api/status', fetcher, {
    refreshInterval: 15000,
  });
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await mutate();
    setRefreshing(false);
  };

  const services = data ? [data.postgres, data.redis, data.qdrant].filter((s) => s.configured) : [];
  const onlineCount = services.filter((s) => s.online).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">System Overview</h1>
          <p className="text-sm text-slate-400 mt-1">
            {isLoading ? 'Checking services…' : `${onlineCount}/${services.length} services online`}
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm text-slate-300 transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatusCard
          title="PostgreSQL"
          subtitle={data?.postgres.host}
          online={data?.postgres?.online}
          value={
            data?.postgres?.online
              ? `${data.postgres.databasesCount ?? 4} DBs • ${data.postgres.latencyMs}ms`
              : 'Offline'
          }
          loading={isLoading}
          href="/postgres"
          icon={<Database size={18} className="text-blue-400" />}
        />
        <StatusCard
          title="Redis"
          subtitle={data?.redis.host}
          online={data?.redis.configured ? data.redis.online : undefined}
          value={optionalValue(data?.redis)}
          loading={isLoading}
          href="/redis"
          icon={<Cpu size={18} className="text-red-400" />}
        />
        <StatusCard
          title="Qdrant"
          subtitle={data?.qdrant.host}
          online={data?.qdrant.configured ? data.qdrant.online : undefined}
          value={optionalValue(data?.qdrant)}
          loading={isLoading}
          href="/qdrant"
          icon={<Boxes size={18} className="text-violet-400" />}
        />
        <StatusCard
          title="Projects"
          subtitle="~/Development"
          online={true}
          value={
            data?.projects
              ? `${data.projects.total} scanned (${data.projects.withDb} with DB)`
              : 'Scan →'
          }
          loading={isLoading}
          href="/projects"
          icon={<FolderOpen size={18} className="text-emerald-400" />}
        />
      </div>

      {/* Error details */}
      {data && (
        <div className="space-y-2">
          {[
            { name: 'PostgreSQL', status: data.postgres },
            { name: 'Redis', status: data.redis },
            { name: 'Qdrant', status: data.qdrant },
          ]
            .filter((s) => s.status.configured && !s.status.online && s.status.error)
            .map((s) => (
              <div key={s.name} className="glass-card px-4 py-3 flex items-center gap-3 text-sm">
                <span className="w-2 h-2 rounded-full bg-red-400 dot-offline" />
                <span className="text-slate-300 font-medium">{s.name}</span>
                <span className="text-slate-500 font-mono text-xs truncate">{s.status.error}</span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
