export const personalizedCourseSystem = {
  title: 'Authenticated, Personalized Course System',
  summary:
    'Production-ready blueprint for authentication, progress tracking, syllabus ingestion, recommendations, and AI-driven dual-track course generation across all languages and topics.',
  auth: {
    providers: ['Email/Password', 'Google', 'GitHub'],
    session: 'Secure HTTP-only cookie sessions with rotating refresh tokens',
    profile: {
      fields: [
        'name',
        'email',
        'preferredLanguages',
        'preferredTopics',
        'trackPreference',
        'institution',
        'syllabusUploads',
        'createdAt',
      ],
    },
  },
  database: {
    engine: 'PostgreSQL',
    tables: [
      {
        name: 'users',
        fields: [
          'id (uuid, pk)',
          'email (unique)',
          'password_hash',
          'name',
          'created_at',
          'updated_at',
        ],
        indexes: ['users_email_idx (email)'],
      },
      {
        name: 'user_profiles',
        fields: [
          'user_id (uuid, pk, fk users.id)',
          'preferred_languages (text[])',
          'preferred_topics (text[])',
          'track_preference (beginner|advanced)',
          'institution',
          'created_at',
          'updated_at',
        ],
        indexes: ['user_profiles_user_id_idx (user_id)'],
      },
      {
        name: 'courses',
        fields: [
          'id (uuid, pk)',
          'language',
          'topic',
          'chapter_structure (jsonb)',
          'metadata (jsonb)',
          'created_at',
        ],
        indexes: ['courses_language_topic_idx (language, topic)'],
      },
      {
        name: 'lessons',
        fields: [
          'id (uuid, pk)',
          'course_id (uuid, fk courses.id)',
          'lesson_number',
          'track_type (beginner|advanced)',
          'video_url',
          'duration_minutes',
          'learning_objectives (text[])',
        ],
        indexes: ['lessons_course_track_idx (course_id, track_type)'],
      },
      {
        name: 'user_progress',
        fields: [
          'id (uuid, pk)',
          'user_id (uuid, fk users.id)',
          'lesson_id (uuid, fk lessons.id)',
          'completion_status (not_started|in_progress|completed)',
          'quiz_score',
          'updated_at',
        ],
        indexes: ['user_progress_user_lesson_idx (user_id, lesson_id)'],
      },
      {
        name: 'user_search_history',
        fields: ['id (uuid, pk)', 'user_id (uuid)', 'query', 'created_at'],
        indexes: ['user_search_user_idx (user_id)', 'user_search_query_idx (query)'],
      },
      {
        name: 'user_viewing_history',
        fields: [
          'id (uuid, pk)',
          'user_id (uuid)',
          'lesson_id (uuid)',
          'video_url',
          'watch_duration_seconds',
          'created_at',
        ],
        indexes: ['user_viewing_user_idx (user_id)'],
      },
      {
        name: 'syllabi',
        fields: [
          'id (uuid, pk)',
          'user_id (uuid)',
          'institution_name',
          'course_code',
          'semester',
          'syllabus_content (text)',
          'uploaded_at',
        ],
      },
      {
        name: 'generated_playlists',
        fields: [
          'id (uuid, pk)',
          'user_id (uuid)',
          'syllabus_id (uuid)',
          'playlist_structure (jsonb)',
          'video_list (jsonb)',
          'created_at',
        ],
      },
    ],
  },
  progressDashboard: {
    components: [
      'LeetCode-style heatmap (daily activity)',
      'Lesson and chapter completion bars',
      'Average quiz score and streaks',
      'Time spent per lesson',
    ],
    metrics: ['totalLessonsCompleted', 'currentStreak', 'avgQuizScore', 'hoursLearned'],
  },
  syllabusIngestion: {
    inputs: ['PDF', 'Text'],
    outputs: ['Chapter map', 'Beginner videos', 'Advanced videos', 'Quizzes', 'Coverage report'],
    coverageTarget: '100% syllabus topic mapping',
  },
  recommendations: {
    signals: ['viewingHistory', 'searchHistory', 'completionData', 'preferredLanguages'],
    cardIndicators: ['watched', 'enrolled', 'completed', 'trending'],
  },
  prompts: {
    authAndDb:
      'Design a secure user authentication and database architecture for an AI-powered programming course platform. Create: (1) authentication with email/password and Google/GitHub, (2) user profiles with learning preferences, (3) PostgreSQL schema for Users, Courses, Lessons, UserProgress, UserSearchHistory, UserViewingHistory, Syllabi, GeneratedPlaylists, (4) relationships for real-time sync, (5) queries for progress, history, and recommendations, including indexing strategies.',
    progressDashboard:
      'Design a progress tracking dashboard with a LeetCode-style heatmap, progress metrics, lesson status indicators, and analytics for quiz scores and time spent. Include data requirements, backend queries, and a black/white UI with Font Awesome icons.',
    syllabusPlaylist:
      'Create an AI system for analyzing uploaded syllabi (PDF/text), extracting topics, and generating a chapter-wise playlist with beginner and advanced video tracks, code examples, quizzes, and a coverage report ensuring 100% topic coverage.',
    recommendations:
      'Design a personalized recommendation system with featured courses, trending topics, and user-specific suggestions based on viewing and search history. Include ranking logic, UI indicators, and data queries.',
    dualTrack:
      'Create a dual-track learning system for [selected topic] in [selected programming language]. Beginner: 8–12 minute one-shot videos with 3–5 questions. Advanced: 15–20 minute deep dives with 5–10 exam-format questions. Provide objectives, real-world context, and track switching rules.',
    validation:
      'Review generated quizzes for correctness, beginner accessibility, advanced rigor, code validity, production realism, and curriculum alignment. Verify learning time estimates and playlist coverage for uploaded syllabi.',
  },
};
