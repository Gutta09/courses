import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import CourseNote from '@/models/CourseNote';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { videoUrl, topic, content, timestamp } = await request.json();

    if (!videoUrl || !topic || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await connectToDatabase();

    const note = await CourseNote.create({
      userId: session.user.id,
      videoUrl,
      topic,
      content,
      timestamp: typeof timestamp === 'number' ? timestamp : null,
    });

    return NextResponse.json({ success: true, noteId: note._id.toString() });
  } catch (error) {
    console.error('Error saving note:', error);
    return NextResponse.json({ error: 'Failed to save note' }, { status: 500 });
  }
}
