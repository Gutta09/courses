import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const items = await prisma.userViewingHistory.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        lesson: {
          include: {
            course: true,
          },
        },
      },
    });

    const mapped = items.map((item) => ({
      id: item.id,
      videoUrl: item.videoUrl,
      createdAt: item.createdAt,
      lesson: item.lesson
        ? {
            id: item.lesson.id,
            title: item.lesson.lessonNumber,
            course: item.lesson.course
              ? {
                  id: item.lesson.course.id,
                  topic: item.lesson.course.topic,
                  language: item.lesson.course.language,
                }
              : null,
          }
        : null,
    }));

    return NextResponse.json({ items: mapped });
  } catch (error) {
    console.error('History list error:', error);
    return NextResponse.json({ error: 'Failed to load history' }, { status: 500 });
  }
}
