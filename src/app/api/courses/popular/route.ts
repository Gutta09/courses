import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongoose';
import UserViewingHistory from '@/models/UserViewingHistory';

function topicFromVideoUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const v = parsed.searchParams.get('v');
    if (v) {
      return `YouTube Video ${v}`;
    }
  } catch {
    // ignore and fallback
  }
  return 'Popular Video';
}

export async function GET() {
  try {
    await connectToDatabase();

    const viewingStats = await UserViewingHistory.aggregate([
      {
        $group: {
          _id: { videoUrl: '$videoUrl' },
          viewCount: { $sum: 1 },
        },
      },
      { $sort: { viewCount: -1 } },
      { $limit: 10 },
    ]);

    if (!viewingStats || viewingStats.length === 0) {
      // No viewing history yet, return empty
      return NextResponse.json({ courses: [] });
    }

    const popularCourses = viewingStats.slice(0, 6).map((stat: { _id: { videoUrl: string }; viewCount: number }) => ({
      id: stat._id.videoUrl,
      language: 'YouTube',
      topic: topicFromVideoUrl(stat._id.videoUrl),
      viewCount: stat.viewCount,
      lessonCount: 1,
      metadata: { videoUrl: stat._id.videoUrl },
    }));

    return NextResponse.json({ courses: popularCourses });
  } catch (error) {
    console.error('Error fetching popular courses:', error);
    return NextResponse.json({ error: 'Failed to fetch popular courses' }, { status: 500 });
  }
}
