'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Icon } from '@/components/Icons';
import NotesPanel from '@/components/NotesPanel';
import CoverageReport from '@/components/CoverageReport';
import { useToast } from '@/components/ui/ToastProvider';

type CoverageStats = {
  totalTopics: number;
  coveredTopics: number;
  uncoveredTopics: Array<{ number: number; topic: string; suggested: boolean }>;
  coveragePercentage: number;
};

export default function SyllabusPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-8">Loading syllabus…</div>}>
      <SyllabusContent />
    </Suspense>
  );
}

function SyllabusContent() {
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const [institution, setInstitution] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [semester, setSemester] = useState('');
  const [syllabus, setSyllabus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [videos, setVideos] = useState<Array<{ topic: string; videos: Array<{ videoId: string; title: string; channelTitle: string; thumbnail?: string }> }>>([]);
  const [coverageStats, setCoverageStats] = useState<CoverageStats | null>(null);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const autoSubmitRef = useRef(false);

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    const validFiles = Array.from(files).filter(file => {
      const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 
                         'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                         'text/plain'];
      return validTypes.includes(file.type);
    });
    setUploadedFiles([...uploadedFiles, ...validFiles]);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const generateSyllabus = useCallback(async (input?: {
    institution: string;
    courseCode: string;
    semester: string;
    syllabus: string;
    uploadedFiles: File[];
  }) => {
    const currentInstitution = input?.institution ?? institution;
    const currentCourseCode = input?.courseCode ?? courseCode;
    const currentSemester = input?.semester ?? semester;
    const currentSyllabus = input?.syllabus ?? syllabus;
    const currentUploadedFiles = input?.uploadedFiles ?? uploadedFiles;

    setIsLoading(true);
    setResult(null);
    setHasGenerated(false);

    const formData = new FormData();
    formData.append('institution', currentInstitution);
    formData.append('courseCode', currentCourseCode);
    formData.append('semester', currentSemester);
    formData.append('syllabus', currentSyllabus);
    currentUploadedFiles.forEach((file, index) => {
      formData.append(`file_${index}`, file);
    });

    try {
      const res = await fetch('/api/syllabus/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setResult(`Syllabus saved. Playlist ID: ${data.playlistId}`);
        setVideos(data.videoList || []);
        setCoverageStats(data.coverageStats || null);
        setHasGenerated(true);
        setUploadedFiles([]);
        setSyllabus('');
        showToast('Playlist generated successfully', 'success');
      } else {
        setResult(data.error || 'Failed to process syllabus');
        showToast(data.error || 'Failed to process syllabus', 'error');
        setVideos([]);
        setCoverageStats(null);
        setHasGenerated(false);
      }
    } catch (err) {
      console.error('Syllabus upload failed:', err);
      setResult('Network error while uploading syllabus. Please try again.');
      showToast('Network error while uploading syllabus', 'error');
      setVideos([]);
      setCoverageStats(null);
      setHasGenerated(false);
    }

    setIsLoading(false);
  }, [institution, courseCode, semester, syllabus, uploadedFiles, showToast]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    await generateSyllabus();
  };

  useEffect(() => {
    const institutionParam = searchParams.get('institution')?.trim() || '';
    const courseCodeParam = searchParams.get('courseCode')?.trim() || '';
    const semesterParam = searchParams.get('semester')?.trim() || '';

    if (institutionParam) setInstitution(institutionParam);
    if (courseCodeParam) setCourseCode(courseCodeParam);
    if (semesterParam) setSemester(semesterParam);

    const quickSearchVideos = async (inst: string, code: string) => {
      setIsLoading(true);
      setResult(null);
      setHasGenerated(false);
      try {
        const res = await fetch('/api/youtube', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: `${inst} ${code} syllabus`, maxResults: 10, order: 'viewCount' }),
        });
        const data = await res.json().catch(() => ({}));
        const found = data.videos || [];
        setVideos([{ topic: `${inst} ${code}`, videos: found }]);
        setCoverageStats(null);
        setHasGenerated(true);
        if (!res.ok) {
          setResult(data.error || 'No videos found for this course');
          showToast(data.error || 'No videos found for this course', 'error');
        }
      } catch (err) {
        console.error('Quick search failed:', err);
        setResult('Network error while fetching videos');
        showToast('Network error while fetching videos', 'error');
        setVideos([] as any);
        setHasGenerated(false);
      } finally {
        setIsLoading(false);
      }
    };

    if (institutionParam && courseCodeParam && !autoSubmitRef.current) {
      autoSubmitRef.current = true;
      // If user did not provide syllabus text or files, perform a quick YouTube search
      if (!syllabus.trim() && uploadedFiles.length === 0) {
        void quickSearchVideos(institutionParam, courseCodeParam);
      } else {
        void generateSyllabus({
          institution: institutionParam,
          courseCode: courseCodeParam,
          semester: semesterParam,
          syllabus: '',
          uploadedFiles: [],
        });
      }
    }
  }, [generateSyllabus, searchParams, showToast, syllabus, uploadedFiles]);

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-start justify-between">
          <div>
            <Link href="/" className="text-zinc-400 hover:text-white text-sm mb-2 inline-flex items-center gap-1.5">
              <Icon.ChevronLeft className="w-3 h-3" /> Back to LearnWave
            </Link>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Icon.ListOl className="w-7 h-7 text-blue-400" /> Syllabus Upload
            </h1>
            <p className="text-zinc-400 mt-2">
              Upload your syllabus and get a chapter‑wise playlist with beginner and advanced tracks.
            </p>
          </div>
          <Link
            href="/history"
            className="text-sm bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-2 rounded-lg flex items-center gap-2"
          >
            <Icon.Clock className="w-4 h-4" /> History
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <form onSubmit={handleGenerate} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <input
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="Institution"
              className="px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white"
            />
            <input
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              placeholder="Course Code"
              className="px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white"
            />
            <input
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              placeholder="Semester"
              className="px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white"
            />
          </div>

          {/* File Upload Area */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              dragActive
                ? 'border-blue-400 bg-blue-950/20'
                : 'border-zinc-700 bg-zinc-800/30 hover:border-zinc-600'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt"
              onChange={(e) => handleFileUpload(e.target.files)}
              className="hidden"
            />
            <Icon.Upload className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <p className="text-white font-medium">Drag & drop files here or click to browse</p>
            <p className="text-zinc-400 text-sm mt-1">PDF, Images, Word docs (.pdf, .png, .jpg, .doc, .docx, .txt)</p>
          </div>

          {/* Uploaded Files List */}
          {uploadedFiles.length > 0 && (
            <div className="bg-zinc-800/50 rounded-lg p-4 space-y-2">
              <p className="text-sm text-zinc-300 font-medium">📎 Attached Files ({uploadedFiles.length})</p>
              <div className="space-y-2">
                {uploadedFiles.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-zinc-900 p-2.5 rounded text-sm">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      {file.type.startsWith('image/') && <Icon.File className="w-4 h-4 text-blue-400 shrink-0" />}
                      {file.type === 'application/pdf' && <Icon.File className="w-4 h-4 text-red-400 shrink-0" />}
                      {(file.type.includes('word') || file.type === 'application/msword') && <Icon.File className="w-4 h-4 text-blue-500 shrink-0" />}
                      {file.type === 'text/plain' && <Icon.File className="w-4 h-4 text-gray-400 shrink-0" />}
                      <span className="text-zinc-300 truncate">{file.name}</span>
                      <span className="text-zinc-500 text-xs shrink-0">({(file.size / 1024).toFixed(1)} KB)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="text-zinc-500 hover:text-red-400 ml-2"
                    >
                      <Icon.Times className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm text-zinc-300 font-medium">Or paste syllabus text</label>
            <textarea
              value={syllabus}
              onChange={(e) => setSyllabus(e.target.value)}
              placeholder="Paste syllabus text here (topics, weeks, modules…)"
              rows={8}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || (!syllabus.trim() && uploadedFiles.length === 0)}
            className="px-4 py-2.5 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Processing…' : 'Generate playlist'}
          </button>
          {result && (
            <p className="text-sm text-zinc-400">{result}</p>
          )}
        </form>

        {coverageStats && coverageStats.totalTopics > 0 && (
          <div className="mt-8">
            <CoverageReport stats={coverageStats} />
          </div>
        )}

        {hasGenerated && (
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Icon.Video className="w-4 h-4 text-red-400" /> Unit-wise Video Playlist
              </h2>
              <span className="text-xs text-zinc-500">{videos.length} units</span>
            </div>
            {videos.length === 0 ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 text-sm text-zinc-400">
                No videos found yet. Please try a different syllabus or add more specific topics.
              </div>
            ) : (
              <div className="space-y-3">
                {videos.map((group, index) => (
                  <details
                    key={group.topic}
                    className="group bg-zinc-900 border border-zinc-800 rounded-lg"
                    open={index === 0}
                  >
                    <summary className="cursor-pointer list-none p-4 flex items-center justify-between hover:bg-zinc-800/40">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-zinc-800 text-zinc-300 text-xs flex items-center justify-center">
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-sm text-white font-medium">Unit {index + 1}: {group.topic}</p>
                          <p className="text-xs text-zinc-500">{group.videos.length} video(s)</p>
                        </div>
                      </div>
                      <Icon.ChevronDown className="w-4 h-4 text-zinc-500 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="border-t border-zinc-800 p-4">
                      {group.videos.length === 0 ? (
                        <div className="bg-zinc-800/40 rounded-lg p-4 text-sm text-zinc-400">
                          No videos found for this unit yet.
                        </div>
                      ) : (
                        <div className="grid md:grid-cols-2 gap-4">
                          {group.videos.map((video) => (
                            <div key={video.videoId} className="bg-zinc-800/40 border border-zinc-700 rounded-lg p-3">
                              <a
                                href={`https://www.youtube.com/watch?v=${video.videoId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block"
                                onClick={() => {
                                  fetch('/api/history/log', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ videoUrl: `https://www.youtube.com/watch?v=${video.videoId}` }),
                                  }).catch(() => undefined);
                                }}
                              >
                                {video.thumbnail && (
                                  <Image
                                    src={video.thumbnail}
                                    alt={video.title}
                                    width={640}
                                    height={360}
                                    className="w-full h-36 object-cover rounded mb-3"
                                  />
                                )}
                                <p className="text-sm text-white font-medium line-clamp-2 hover:text-blue-400 transition-colors">{video.title}</p>
                                <p className="text-xs text-zinc-500 mt-1 truncate hover:text-blue-300 transition-colors">{video.channelTitle}</p>
                              </a>
                              <div className="mt-3">
                                <NotesPanel videoUrl={`https://www.youtube.com/watch?v=${video.videoId}`} topic={group.topic} />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
