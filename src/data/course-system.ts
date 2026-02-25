export const courseSystemBlueprint = {
  title: 'Universal Programming Course System',
  description:
    'A production-ready, AI-assisted course design system that generates dual-track learning paths for any programming language, framework, or topic. Aligned with college CS curricula and TakeUForward sequencing.',
  languages: [
    'C++', 'Python', 'JavaScript', 'Java', 'C#', 'Go', 'Rust', 'PHP', 'C', 'Swift', 'Kotlin',
    'Ruby', 'TypeScript', 'Scala', 'Haskell', 'Elixir', 'R', 'MATLAB', 'Lua', 'Perl', 'Groovy',
    'Clojure', 'Erlang', 'F#', 'OCaml', 'Scheme', 'React', 'SQL', 'Dart', 'Julia',
    'Flutter', 'Node.js', 'Next.js', 'Vue', 'Angular'
  ],
  tracks: [
    {
      id: 'beginner',
      title: 'Beginner Track (One‑Shot Summaries)',
      duration: '8–12 minutes per lesson',
      focus: 'Conceptual overview: what/why, minimal syntax, gentle pacing',
      quizzes: '3–5 quick-reference questions per lesson',
    },
    {
      id: 'advanced',
      title: 'Advanced Track (Deep‑Dive Series)',
      duration: '15–20 minutes per lesson',
      focus: 'Implementation details, edge cases, performance, production patterns',
      quizzes: '5–10 exam-format questions per lesson',
    },
  ],
  workflowSteps: [
    {
      step: 1,
      title: 'Curriculum Alignment & Chapter Map',
      tool: 'ChatGPT / Claude',
      prompt:
        'Research and list standard CS curriculum topics from MIT, Stanford, CMU, Berkeley and cross-reference with TakeUForward. For the selected topic and language, organize a chapter-wise path from fundamentals to advanced. Include objectives for beginner and advanced learners, time estimates, real-world use cases, and common pitfalls.',
    },
    {
      step: 2,
      title: 'Dual‑Track Learning Design',
      tool: 'ChatGPT / Claude',
      prompt:
        'Create a dual-track learning system for [selected topic] in [selected programming language]. Beginner: 8–12 minute one-shot conceptual videos. Advanced: 15–20 minute deep dives with implementation details and edge cases. Provide objectives and transition guidance between tracks.',
    },
    {
      step: 3,
      title: 'Video Curation & Mapping',
      tool: 'ChatGPT with browsing / Manual verification',
      prompt:
        'Find 3–4 YouTube videos for each lesson and track. Beginner videos should be short and conceptual; advanced videos should include implementation and production context. Provide title, channel, language, URL, duration, relevance, and recommended timestamps.',
    },
    {
      step: 4,
      title: 'Code Examples (Correct + Mistakes)',
      tool: 'ChatGPT / Claude / GitHub Copilot',
      prompt:
        'Generate code examples for each concept in the selected language. Provide correct implementations plus common mistakes with fixes and explanations. Follow idiomatic style and include complexity notes.',
    },
    {
      step: 5,
      title: 'Quizzes & Exam‑Format Assessments',
      tool: 'ChatGPT / Claude',
      prompt:
        'Create 3–5 beginner questions (quick checks) and 5–10 advanced questions (exam‑format) per lesson. Include code writing, debugging, and scenario-based questions. Provide answer keys with explanations and performance notes.',
    },
    {
      step: 6,
      title: 'Quality Review & Validation',
      tool: 'Human review + LLM QA pass',
      prompt:
        'Validate videos, code correctness, difficulty alignment, real‑world relevance, and time estimates. Ensure alignment with university syllabi and TakeUForward sequence.',
    },
  ],
  prompts: {
    dualTrack:
      'Create a dual-track learning system for [selected topic] in [selected programming language] that allows learners to choose between Beginner and Advanced paths. For the Beginner track, design 8–12 minute one-shot video summaries for each core concept. For the Advanced track, design 15–20 minute comprehensive lessons with implementation details, edge cases, and production patterns. Provide learning objectives for each track and describe how learners can transition between tracks.',
    curriculum:
      'Research and list standard DSA and programming fundamentals topics covered in CS undergraduate curricula (MIT, Stanford, CMU, Berkeley, Harvard, Princeton) and cross-reference with TakeUForward. For [selected topic] in [selected programming language], organize a chapter-wise path with objectives for beginner and advanced learners, real-world applications, time estimates, and pitfalls.',
    videoCuration:
      'Find 3–4 YouTube videos teaching [specific concept] in [selected programming language]. Beginner track: 8–12 minute conceptual overviews. Advanced track: 15–20 minute deep dives with implementation details and production context. Provide title, channel, language, URL, duration, relevance, level, and recommended timestamps.',
    quizzes:
      'Create quiz questions for [lesson topic] in [selected programming language]. Beginner: 3–5 basic comprehension questions. Advanced: 5–10 exam‑format questions including code writing, debugging, and real‑world scenarios. Provide answer keys with explanations, references to video timestamps, and performance notes.',
    validation:
      'Review these quiz questions for [topic] in [selected programming language]. Verify beginner accessibility, advanced rigor, correct and runnable code, real‑world relevance, debugging accuracy, curriculum alignment, and realistic time estimates. Suggest improvements to maintain academic rigor and practical relevance.',
  },
  guardrails: [
    'Verify all video links are accessible in target regions before publishing.',
    'Test all code examples in the target language runtime/compiler.',
    'Ensure time estimates account for practice, debugging, and prerequisite gaps.',
    'Confirm real‑world scenarios reflect actual production use cases.',
    'Use a black background with white text and Font Awesome icons only.',
  ],
};
