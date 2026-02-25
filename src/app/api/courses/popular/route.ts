import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // Get most-viewed lessons/courses across all users
    const viewingStats = await prisma.userViewingHistory.groupBy({
      by: ['lessonId', 'videoUrl'],
      _count: {
        id: true,
      },
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
      take: 10,
    });

    if (!viewingStats || viewingStats.length === 0) {
      // No viewing history yet, return empty
      return NextResponse.json({ courses: [] });
    }

    // Get lesson details for the most viewed lessons
    const lessonIds = viewingStats
      .filter((stat: typeof viewingStats[0]) => stat.lessonId)
      .map((stat: typeof viewingStats[0]) => stat.lessonId) as string[];

    const lessons = await prisma.lesson.findMany({
      where: {
        id: {
          in: lessonIds,
        },
      },
      include: {
        course: true,
      },
    });

    // Group by course and aggregate view counts
    const courseStats: {
      [key: string]: {
        course: any;
        viewCount: number;
        lessonCount: number;
      };
    } = {};

    for (const stat of viewingStats as typeof viewingStats) {
      if (!stat.lessonId) continue;

      const lesson = lessons.find((l: typeof lessons[0]) => l.id === stat.lessonId);
      if (!lesson) continue;

      const courseId = lesson.courseId;
      if (!courseStats[courseId]) {
        courseStats[courseId] = {
          course: lesson.course,
          viewCount: 0,
          lessonCount: 0,
        };
      }

      courseStats[courseId].viewCount += stat._count.id;
      courseStats[courseId].lessonCount += 1;
    }

    // Convert to array and sort by view count
    const popularCourses = Object.values(courseStats)
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, 6)
      .map((stat) => ({
        id: stat.course.id,
        language: stat.course.language,
        topic: stat.course.topic,
        viewCount: stat.viewCount,
        lessonCount: stat.lessonCount,
        metadata: stat.course.metadata,
      }));

    return NextResponse.json({ courses: popularCourses });
  } catch (error) {
    console.error('Error fetching popular courses:', error);
    return NextResponse.json({ error: 'Failed to fetch popular courses' }, { status: 500 });
  }
}
