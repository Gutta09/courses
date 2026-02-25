export interface CodeExample {
  language: string;
  code: string;
  explanation: string;
}

export interface CommonMistake {
  wrongCode: string;
  correctCode: string;
  explanation: string;
  language: string;
}

export interface RealWorldApplication {
  industry: string;
  useCase: string;
  description: string;
  companies?: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  type: 'multiple-choice' | 'short-answer' | 'code-based' | 'real-world-scenario';
  codeExamples?: CodeExample[];
  videoTimestamp?: string;
}

export interface YouTubeVideo {
  videoId: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
  language: string;
  duration?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  timestamps?: { time: string; topic: string }[];
}

export interface DSALesson {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  realWorldContext: string;
  estimatedTime: {
    video: string;
    practice: string;
    total: string;
  };
  content: string;
  codeExamples: CodeExample[];
  commonMistakes: CommonMistake[];
  realWorldApplications: RealWorldApplication[];
  youtubeVideos: YouTubeVideo[];
  quiz: QuizQuestion[];
}

export interface DSAChapter {
  id: string;
  number: number;
  title: string;
  description: string;
  totalEstimatedTime: string;
  prerequisites: string[];
  realWorldOverview: string;
  lessons: DSALesson[];
}

export interface DSACourse {
  id: string;
  title: string;
  description: string;
  totalChapters: number;
  totalLessons: number;
  totalEstimatedTime: string;
  targetAudience: string[];
  prerequisites: string[];
  chapters: DSAChapter[];
  createdAt: string;
}

// Supported programming languages
export const SUPPORTED_LANGUAGES = [
  'C++', 'Python', 'JavaScript', 'Java', 'C#', 'Go', 'Rust', 'PHP', 'C', 
  'Swift', 'Kotlin', 'Ruby', 'TypeScript', 'Scala', 'Haskell', 'Elixir',
  'R', 'MATLAB', 'Lua', 'Perl', 'Groovy', 'Clojure', 'Erlang', 'F#', 
  'OCaml', 'Scheme', 'Dart', 'Julia'
] as const;

export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number];
