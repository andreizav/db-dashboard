import IORedis from 'ioredis';
import { checkService, serviceUrl, type ServiceStatus } from './service-config';

const redisUrl = () => serviceUrl('REDIS_URL', 'redis://localhost:6379');

/** One short-lived connection per request: no reconnect loop in the background when Redis is down. */
async function withRedis<T>(run: (client: IORedis) => Promise<T>): Promise<T> {
  const client = new IORedis(redisUrl(), {
    maxRetriesPerRequest: 0,
    connectTimeout: 3000,
    lazyConnect: true,
    retryStrategy: () => null,
  });
  let connectionError: Error | undefined;
  client.on('error', (err: Error) => {
    connectionError = err;
  });
  try {
    await client.connect();
    return await run(client);
  } catch (err) {
    throw connectionError ?? err;
  } finally {
    client.disconnect();
  }
}

export function getRedisStatus(): Promise<ServiceStatus> {
  return checkService(redisUrl, () => withRedis((client) => client.ping()));
}

export interface RedisStats {
  usedMemoryHuman: string;
  connectedClients: number;
  uptimeInSeconds: number;
  totalKeys: number;
  redisVersion: string;
}

export async function getRedisInfo(): Promise<RedisStats> {
  const infoRaw = await withRedis((client) => client.info());

  const parse = (key: string): string => {
    const match = infoRaw.match(new RegExp(`^${key}:(.+)$`, 'm'));
    return match ? match[1].trim() : '';
  };

  // Sum db* keys counts
  const dbMatches = infoRaw.matchAll(/^db\d+:keys=(\d+)/gm);
  let totalKeys = 0;
  for (const m of dbMatches) {
    totalKeys += parseInt(m[1], 10);
  }

  return {
    usedMemoryHuman: parse('used_memory_human'),
    connectedClients: parseInt(parse('connected_clients') || '0', 10),
    uptimeInSeconds: parseInt(parse('uptime_in_seconds') || '0', 10),
    totalKeys,
    redisVersion: parse('redis_version'),
  };
}
