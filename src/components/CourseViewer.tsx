'use client';

import { useState } from 'react';
import { Course } from '@/types/course';
import LessonCard from './LessonCard';
import { Icon } from './Icons';

interface CourseViewerProps {
  course: Course;
  onReset: () => void;
}

export default function CourseViewer({ course, onReset }: CourseViewerProps) {
  const [activeLesson, setActiveLesson] = useState<string | null>(course.lessons[0]?.id || null);

  const totalVideos = course.lessons.reduce((sum, lesson) => sum + lesson.youtubeVideos.length, 0);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Course Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 mb-8">
        <div className="flex justify-between items-start mb-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            course.difficulty === 'beginner' ? 'bg-green-900/50 text-green-400' :
            course.difficulty === 'intermediate' ? 'bg-yellow-900/50 text-yellow-400' :
            'bg-orange-900/50 text-orange-400'
          }`}>
            {course.difficulty.charAt(0).toUpperCase() + course.difficulty.slice(1)}
          </span>
          <button
            onClick={onReset}
            className="text-zinc-400 hover:text-white flex items-center gap-2 text-sm"
          >
            <Icon.ArrowLeft className="w-4 h-4" />
            Create New Course
          </button>
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">{course.title}</h1>
        <p className="text-white/90 text-base mb-8 leading-relaxed max-w-3xl">{course.description}</p>
        
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-3 bg-zinc-800 rounded-lg px-4 py-2">
            <Icon.BookOpen className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-zinc-500 text-xs uppercase">Lessons</p>
              <p className="text-white font-semibold">{course.lessons.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-zinc-800 rounded-lg px-4 py-2">
            <Icon.Video className="w-5 h-5 text-orange-400" />
            <div>
              <p className="text-zinc-500 text-xs uppercase">Videos</p>
              <p className="text-white font-semibold">{totalVideos}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-zinc-800 rounded-lg px-4 py-2">
            <Icon.Clock className="w-5 h-5 text-yellow-400" />
            <div>
              <p className="text-zinc-500 text-xs uppercase">Duration</p>
              <p className="text-white font-semibold">{course.estimatedDuration}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lessons */}
      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-white mb-6">Course Lessons</h2>
        {course.lessons.map((lesson, index) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            lessonNumber={index + 1}
            isActive={activeLesson === lesson.id}
            onToggle={() => setActiveLesson(activeLesson === lesson.id ? null : lesson.id)}
          />
        ))}
      </div>

      {/* Course Progress */}
      <div className="mt-12 bg-zinc-900 border border-zinc-800 rounded-xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Icon.ChartLine className="w-4 h-4 text-green-400" /> Course Summary
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-zinc-800 rounded-xl p-6 text-center border border-zinc-700">
            <p className="text-4xl font-bold text-blue-400 mb-2">{course.lessons.length}</p>
            <p className="text-zinc-400 text-sm font-medium">Total Lessons</p>
          </div>
          <div className="bg-zinc-800 rounded-xl p-6 text-center border border-zinc-700">
            <p className="text-4xl font-bold text-orange-400 mb-2">{totalVideos}</p>
            <p className="text-zinc-400 text-sm font-medium">Video Resources</p>
          </div>
        </div>
      </div>
    </div>
  );
}
