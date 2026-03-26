import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import CourseNote from '@/models/CourseNote';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const videoUrl = searchParams.get('videoUrl');

    await connectToDatabase();

    let notes;
    if (videoUrl) {
      notes = await CourseNote.find({
        userId: session.user.id,
        videoUrl,
      })
        .sort({ createdAt: -1 })
        .lean();
    } else {
      notes = await CourseNote.find({
        userId: session.user.id,
      })
        .sort({ createdAt: -1 })
        .limit(100)
        .lean();
    }

    return NextResponse.json({
      notes: notes.map((note) => ({
        id: note._id.toString(),
        userId: note.userId,
        videoUrl: note.videoUrl,
        topic: note.topic,
        content: note.content,
        timestamp: note.timestamp,
        createdAt: note.createdAt,
        updatedAt: note.updatedAt,
      })),
    });
  } catch (error) {
    console.error('Error fetching notes:', error);
    return NextResponse.json({ error: 'Failed to fetch notes' }, { status: 500 });
  }
}
