import { NextResponse } from 'next/server';
import { listCollections } from '@/lib/qdrant';
import { NotConfiguredError } from '@/lib/service-config';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const collections = await listCollections();
    return NextResponse.json({ collections });
  } catch (err) {
    if (err instanceof NotConfiguredError) return NextResponse.json({ configured: false, collections: [] });
    return NextResponse.json({ error: (err as Error).message, collections: [] }, { status: 500 });
  }
}
