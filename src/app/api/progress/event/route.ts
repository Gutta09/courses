import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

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

    const event = await prisma.progressEvent.create({
      data: {
        userId: session.user.id,
        lessonId: lessonId || null,
        eventType,
        metadata: metadata || null,
      },
    });

    if (lessonId) {
      await prisma.userProgress.upsert({
        where: {
          userId_lessonId: {
            userId: session.user.id,
            lessonId,
          },
        },
        update: {
          completionStatus: completionStatus || undefined,
          quizScore: typeof quizScore === 'number' ? quizScore : undefined,
        },
        create: {
          userId: session.user.id,
          lessonId,
          completionStatus: completionStatus || 'in_progress',
          quizScore: typeof quizScore === 'number' ? quizScore : null,
        },
      });
    }

    return NextResponse.json({ event });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record progress' }, { status: 500 });
  }
}
