import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import UserViewingHistory from '@/models/UserViewingHistory';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const videoUrl = body?.videoUrl as string | undefined;
    const lessonId = body?.lessonId as string | undefined;
    const watchDurationSeconds = body?.watchDurationSeconds as number | undefined;

    if (!videoUrl) {
      return NextResponse.json({ error: 'videoUrl is required' }, { status: 400 });
    }

    await connectToDatabase();

    await UserViewingHistory.create({
      userId: session.user.id,
      videoUrl,
      lessonId: lessonId || null,
      watchDurationSeconds: typeof watchDurationSeconds === 'number' ? watchDurationSeconds : null,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('History log error:', error);
    return NextResponse.json({ error: 'Failed to log history' }, { status: 500 });
  }
}
