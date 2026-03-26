import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import ProgressEvent from '@/models/ProgressEvent';
import UserProgress from '@/models/UserProgress';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { eventType, lessonId, metadata, completionStatus, quizScore } = await request.json();

    if (!eventType) {
      return NextResponse.json({ error: 'eventType is required' }, { status: 400 });
    }

    await connectToDatabase();

    const event = await ProgressEvent.create({
      userId: session.user.id,
      lessonId: lessonId || null,
      eventType,
      metadata: metadata || null,
    });

    if (lessonId) {
      await UserProgress.findOneAndUpdate(
        {
          userId: session.user.id,
          lessonId,
        },
        {
          $set: {
            completionStatus: completionStatus || 'in_progress',
            quizScore: typeof quizScore === 'number' ? quizScore : null,
          },
          $setOnInsert: {
            userId: session.user.id,
            lessonId,
          },
        },
        {
          upsert: true,
          new: true,
        }
      );
    }

    return NextResponse.json({
      event: {
        id: event._id.toString(),
        userId: event.userId,
        lessonId: event.lessonId,
        eventType: event.eventType,
        metadata: event.metadata,
        createdAt: event.createdAt,
      },
    });
  } catch (error) {
    console.error('Progress event error:', error);
    return NextResponse.json({ error: 'Failed to record progress' }, { status: 500 });
  }
}
