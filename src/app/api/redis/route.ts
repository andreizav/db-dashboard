import { NextResponse } from 'next/server';
import { getRedisInfo } from '@/lib/redis';
import { NotConfiguredError } from '@/lib/service-config';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const stats = await getRedisInfo();
    return NextResponse.json(stats);
  } catch (err) {
    if (err instanceof NotConfiguredError) return NextResponse.json({ configured: false });
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
