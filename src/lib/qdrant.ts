import { QdrantClient } from '@qdrant/js-client-rest';
import { checkService, serviceUrl, type ServiceStatus } from './service-config';

const qdrantUrl = () => serviceUrl('QDRANT_URL', 'http://localhost:6333');

let client: QdrantClient | null = null;

function getClient(): QdrantClient {
  client ??= new QdrantClient({ url: qdrantUrl(), timeout: 3000, checkCompatibility: false });
  return client;
}

export interface CollectionInfo {
  name: string;
  vectorsCount: number;
  vectorSize: number;
  distance: string;
}

export function getQdrantStatus(): Promise<ServiceStatus> {
  return checkService(qdrantUrl, () => getClient().getCollections());
}

export async function listCollections(): Promise<CollectionInfo[]> {
  const client = getClient();
  const response = await client.getCollections();
  const results: CollectionInfo[] = [];

  for (const coll of response.collections) {
    try {
      const info = await client.getCollection(coll.name);
      const params = info.config.params;

      // Handle both named and unnamed vector configs
      let vectorSize = 0;
      let distance = 'Unknown';

      if (params.vectors) {
        const vectors = params.vectors;
        if (typeof vectors === 'object' && 'size' in vectors) {
          // Unnamed vector config
          vectorSize = (vectors as { size: number }).size;
          distance = (vectors as { distance: string }).distance ?? 'Unknown';
        } else if (typeof vectors === 'object') {
          // Named vectors: pick the first one
          const firstKey = Object.keys(vectors)[0];
          if (firstKey) {
            const first = (vectors as Record<string, { size: number; distance: string }>)[firstKey];
            vectorSize = first.size;
            distance = first.distance ?? 'Unknown';
          }
        }
      }

      results.push({
        name: coll.name,
        vectorsCount: info.points_count ?? 0,
        vectorSize,
        distance,
      });
    } catch {
      results.push({
        name: coll.name,
        vectorsCount: 0,
        vectorSize: 0,
        distance: 'Error',
      });
    }
  }

  return results;
}
