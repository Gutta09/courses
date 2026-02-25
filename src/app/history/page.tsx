'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/Icons';

interface HistoryItem {
  id: string;
  videoUrl: string;
  createdAt: string;
  lesson: {
    id: string;
    title: number;
    course: { id: string; topic: string; language: string } | null;
  } | null;
}

function getVideoId(url: string): string | null {
  const match = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?&]+)/);
  return match?.[1] ?? null;
}

export default function HistoryPage() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/history/list')
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setError('Failed to load history.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <Link href="/" className="text-zinc-400 hover:text-white text-sm mb-2 inline-flex items-center gap-1.5">
              <Icon.ChevronLeft className="w-3 h-3" /> Back to Course Builder
            </Link>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Icon.Clock className="w-7 h-7 text-blue-400" /> Viewing History
            </h1>
            <p className="text-zinc-400 mt-2">Your recently watched videos</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {loading && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-zinc-400">
            Loading history...
          </div>
        )}
        {error && (
          <div className="bg-red-950/50 border border-red-800 rounded-xl p-6 text-red-300">
            {error}
          </div>
        )}
        {!loading && !error && items.length === 0 && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-zinc-400">
            No history yet. Start watching videos to see them here.
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <div className="space-y-4">
            {items.map((item) => {
              const videoId = getVideoId(item.videoUrl);
              const thumbnail = videoId ? `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg` : null;

              return (
                <a
                  key={item.id}
                  href={item.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-zinc-900 border border-zinc-800 rounded-xl p-4 hover:border-zinc-700 transition-colors"
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    {thumbnail && (
                      <img
                        src={thumbnail}
                        alt="Video thumbnail"
                        className="w-full md:w-56 h-32 object-cover rounded-lg"
                      />
                    )}
                    <div className="flex-1">
                      <p className="text-sm text-white font-medium">{item.videoUrl}</p>
                      {item.lesson?.course && (
                        <p className="text-xs text-zinc-500 mt-1">
                          {item.lesson.course.language} · {item.lesson.course.topic} · Lesson {item.lesson.title}
                        </p>
                      )}
                      <p className="text-xs text-zinc-500 mt-2">
                        Watched on {new Date(item.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
