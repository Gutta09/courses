# 🎓 LearnWave

An AI-powered course builder that automatically generates complete courses with YouTube videos, lessons, and quizzes using OpenAI and YouTube APIs.

**▶️ Live demo: [courses-sigma-pink.vercel.app](https://courses-sigma-pink.vercel.app)**

[![CI](https://github.com/Gutta09/courses/actions/workflows/ci.yml/badge.svg)](https://github.com/Gutta09/courses/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Features

- **AI-Generated Courses**: Enter any topic and get a complete course structure
- **YouTube Integration**: Relevant videos embedded for each lesson
- **Interactive Quizzes**: AI-generated quizzes to test your knowledge
- **Structured Learning**: Progressive lessons with clear objectives
- **Customizable**: Choose difficulty level and number of lessons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key (get one at [platform.openai.com](https://platform.openai.com/api-keys))
- YouTube Data API key (get one at [Google Cloud Console](https://console.cloud.google.com/apis/credentials))
- MongoDB URI (local or Atlas)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create your local environment file:
   ```bash
   cp .env.example .env.local
   ```

3. Configure required values in `.env.local`:
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=replace_with_secure_random
   MONGODB_URI=mongodb://localhost:27017/learnwave
   MONGODB_DB=learnwave
   OPENAI_API_KEY=your_openai_api_key_here
   YOUTUBE_API_KEY=your_youtube_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter a topic (e.g., "C++ Pointers", "React Hooks", "Machine Learning")
2. Select the number of lessons (3-6)
3. Choose difficulty level (Beginner/Intermediate/Advanced)
4. Click "Generate Course with AI"
5. Browse through lessons, watch videos, and take quizzes!

## Mock Mode

If you don't configure API keys, the app will work in mock mode with sample data. This is useful for testing the UI and functionality without API costs.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **APIs**: OpenAI GPT-4o-mini, YouTube Data API v3

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate-course/route.ts  # Course generation API
│   │   └── youtube/route.ts          # YouTube search API
│   ├── page.tsx                      # Main page
│   └── layout.tsx                    # App layout
├── components/
│   ├── CourseGeneratorForm.tsx       # Topic input form
│   ├── CourseViewer.tsx              # Course display
│   ├── LessonCard.tsx                # Individual lesson
│   ├── QuizComponent.tsx             # Quiz functionality
│   └── YouTubeEmbed.tsx              # Video embeds
└── types/
    └── course.ts                     # TypeScript types
```

## License

MIT
