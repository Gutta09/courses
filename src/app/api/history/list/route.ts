import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import UserViewingHistory from '@/models/UserViewingHistory';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();

    const items = await UserViewingHistory.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    const mapped = items.map((item) => ({
      id: item._id.toString(),
      videoUrl: item.videoUrl,
      createdAt: item.createdAt,
      lesson: null,
    }));

    return NextResponse.json({ items: mapped });
  } catch (error) {
    console.error('History list error:', error);
    return NextResponse.json({ error: 'Failed to load history' }, { status: 500 });
  }
}
