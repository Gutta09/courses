export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  content: string;
  youtubeVideos: YouTubeVideo[];
  quiz: QuizQuestion[];
}

export interface Course {
  id: string;
  title: string;
  topic: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: string;
  lessons: Lesson[];
  createdAt: string;
}

export interface YouTubeVideo {
  videoId: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
  duration?: string;
}

export interface GenerateCourseRequest {
  topic: string;
  numberOfLessons?: number;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
}

export interface GenerateCourseResponse {
  success: boolean;
  course?: Course;
  error?: string;
}
