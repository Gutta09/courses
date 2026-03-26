'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/Icons';

export default function HeroSection() {
  const quotes = [
    "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela",
    "Learning is not attainment of knowledge but improvement of the mind. - Aristotle",
    "The best time to plant a tree was 20 years ago. The second best time is now. - Chinese Proverb",
    "Education is the passport to the future, for tomorrow belongs to those who prepare for it today. - Malcolm X",
    "Learning never exhausts the mind. - Leonardo da Vinci",
  ];

  const [randomQuote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col px-4 py-12">
      {/* Navigation */}
      <header className="w-full border-b border-zinc-800 mb-12">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon.BookOpen className="w-6 h-6 text-blue-400" />
            <h1 className="text-2xl font-bold">LearnWave</h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/auth/signin"
              className="px-4 py-2 text-white hover:text-blue-400 transition-colors font-medium"
            >
              Sign in
            </a>
            <a
              href="/auth/signup"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Try LearnWave Free
            </a>
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <main className="max-w-4xl mx-auto text-center flex-1">
        {/* Main Heading */}
        <div className="mb-8">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            AI Study Plans for Engineering Students
          </h2>
          <p className="text-xl md:text-2xl text-zinc-400 mb-8">
            Upload your syllabus, extract topics instantly, and get the most-viewed YouTube videos for each unit.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-10">
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg px-4 py-3">
            <p className="text-white font-semibold">30s setup</p>
            <p className="text-zinc-400 text-sm">Generate a course map from topic or syllabus</p>
          </div>
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg px-4 py-3">
            <p className="text-white font-semibold">OCR + parsing</p>
            <p className="text-zinc-400 text-sm">Extract units from PDF, DOCX, and images</p>
          </div>
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg px-4 py-3">
            <p className="text-white font-semibold">Most-viewed videos</p>
            <p className="text-zinc-400 text-sm">Ranked by topic relevance and YouTube view stats</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/auth/signup"
            className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Icon.User className="w-5 h-5" />
            Start Learning in 30 Seconds
          </Link>
          <Link
            href="/auth/signin"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Icon.Plus className="w-5 h-5" />
            I already have an account
          </Link>
        </div>

        {/* Inspirational Quote */}
        <div className="bg-linear-to-r from-zinc-900 to-zinc-800 border border-zinc-700 rounded-xl p-8 mb-16 shadow-lg">
          <div className="flex items-start gap-4">
            <Icon.Lightbulb className="w-8 h-8 text-yellow-400 shrink-0 mt-1" />
            <blockquote className="text-lg md:text-xl italic text-zinc-100 leading-relaxed">
              {randomQuote}
            </blockquote>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            {
              icon: <Icon.Bolt className="w-8 h-8 text-yellow-400" />,
              title: 'AI-Powered',
              description: 'Build unit-wise learning plans with AI-generated structure and quizzes',
            },
            {
              icon: <Icon.BookOpen className="w-8 h-8 text-blue-400" />,
              title: 'Comprehensive',
              description: 'From beginner fundamentals to advanced interview-style preparation',
            },
            {
              icon: <Icon.Bullseye className="w-8 h-8 text-green-400" />,
              title: 'Goal-Oriented',
              description: 'Focus only on your syllabus topics and exam-relevant outcomes',
            },
          ].map((feature, idx) => (
            <div key={idx} className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-colors">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-zinc-400">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-zinc-800">
          <p className="text-zinc-500 text-sm mb-6">Trusted by learners and educators worldwide</p>
          <div className="flex flex-wrap justify-center gap-4 text-zinc-400">
            <div className="flex items-center gap-2">
              <Icon.CheckCircle className="w-4 h-4 text-green-400" />
              <span>AI-Powered Learning</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon.CheckCircle className="w-4 h-4 text-green-400" />
              <span>Community Driven</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon.CheckCircle className="w-4 h-4 text-green-400" />
              <span>100% Free & Open Source</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-800 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center text-zinc-500 text-sm">
          <p>© 2026 LearnWave. Build your future with AI-powered learning.</p>
        </div>
      </footer>
    </div>
  );
}
