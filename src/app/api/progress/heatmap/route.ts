import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import ProgressEvent from '@/models/ProgressEvent';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const days = 90;
  const start = new Date();
  start.setDate(start.getDate() - days + 1);

  await connectToDatabase();

  const events = await ProgressEvent.find({
    userId: session.user.id,
    createdAt: { $gte: start },
  })
    .select({ createdAt: 1 })
    .lean();

  const buckets = new Map<string, number>();
  for (const event of events) {
    const key = event.createdAt.toISOString().slice(0, 10);
    buckets.set(key, (buckets.get(key) || 0) + 1);
  }

  const data = [] as Array<{ date: string; count: number }>;
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    data.push({ date: key, count: buckets.get(key) || 0 });
  }

  return NextResponse.json({ data });
}
