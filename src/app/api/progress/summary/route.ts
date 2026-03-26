import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import UserProgress from '@/models/UserProgress';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectToDatabase();

    const progress = await UserProgress.find({ userId: session.user.id })
      .select({ completionStatus: 1, quizScore: 1 })
      .lean();

    const completedLessons = progress.filter((p) => p.completionStatus === 'completed').length;
    const avgQuizScore = progress.length
      ? Math.round(progress.reduce((acc, p) => acc + (p.quizScore || 0), 0) / progress.length)
      : 0;

    return NextResponse.json({ completedLessons, avgQuizScore });
  } catch {
    return NextResponse.json({ error: 'Failed to load progress summary' }, { status: 500 });
  }
}
