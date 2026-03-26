import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import Syllabus from '@/models/Syllabus';
import GeneratedPlaylist from '@/models/GeneratedPlaylist';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectToDatabase();

    const syllabi = await Syllabus.find({ userId: session.user.id })
      .sort({ uploadedAt: -1 })
      .lean();

    const syllabusIds = syllabi.map((s) => s._id.toString());
    const playlists = await GeneratedPlaylist.find({
      syllabusId: { $in: syllabusIds },
    }).lean();

    const playlistBySyllabus = new Map<string, typeof playlists>();
    for (const playlist of playlists) {
      const key = playlist.syllabusId;
      const arr = playlistBySyllabus.get(key) || [];
      arr.push(playlist);
      playlistBySyllabus.set(key, arr);
    }

    const items = syllabi.map((item) => ({
      id: item._id.toString(),
      userId: item.userId,
      institutionName: item.institutionName,
      courseCode: item.courseCode,
      semester: item.semester,
      syllabusContent: item.syllabusContent,
      uploadedAt: item.uploadedAt,
      playlists: (playlistBySyllabus.get(item._id.toString()) || []).map((p) => ({
        id: p._id.toString(),
        userId: p.userId,
        syllabusId: p.syllabusId,
        playlistStructure: p.playlistStructure,
        videoList: p.videoList,
        createdAt: p.createdAt,
      })),
    }));

    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ error: 'Failed to load syllabi' }, { status: 500 });
  }
}
