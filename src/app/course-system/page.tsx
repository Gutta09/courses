'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { courseSystemBlueprint } from '@/data/course-system';
import { Icon } from '@/components/Icons';

export default function CourseSystemPage() {
  const [language, setLanguage] = useState('Python');
  const [topic, setTopic] = useState('Data Structures & Algorithms');
  const [track, setTrack] = useState<'beginner' | 'advanced'>('beginner');

  const filteredLanguages = useMemo(() => {
    return courseSystemBlueprint.languages.sort();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <Link href="/" className="text-zinc-400 hover:text-white text-sm mb-2 inline-flex items-center gap-1.5">
            <Icon.ChevronLeft className="w-3 h-3" /> Back to Course Builder
          </Link>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Icon.Rocket className="w-7 h-7 text-blue-400" />
            Universal Course System
          </h1>
          <p className="text-zinc-400 mt-2">
            A repeatable AI‑assisted workflow to generate dual‑track courses for any language, framework, or topic.
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-12">
        <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Icon.Cog className="w-5 h-5 text-green-400" />
            Language & Topic Selection
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-zinc-400 text-sm mb-2">Programming Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-500"
              >
                {filteredLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-zinc-400 text-sm mb-2">Topic</label>
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Pointers, React Hooks, Graph Algorithms"
                className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-500"
              />
            </div>
            <div>
              <label className="block text-zinc-400 text-sm mb-2">Track</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setTrack('beginner')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    track === 'beginner'
                      ? 'bg-white text-black'
                      : 'bg-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  Beginner
                </button>
                <button
                  onClick={() => setTrack('advanced')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    track === 'advanced'
                      ? 'bg-white text-black'
                      : 'bg-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  Advanced
                </button>
              </div>
            </div>
          </div>
          <div className="mt-4 text-sm text-zinc-400">
            Selected: <span className="text-white">{language}</span> · <span className="text-white">{topic}</span> ·{' '}
            <span className="text-white">{track === 'beginner' ? 'Beginner Track' : 'Advanced Track'}</span>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Icon.ListOl className="w-5 h-5 text-yellow-400" />
            Dual‑Track Structure
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {courseSystemBlueprint.tracks.map((t) => (
              <div key={t.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
                <h3 className="font-semibold flex items-center gap-2">
                  {t.id === 'beginner' ? (
                    <Icon.Lightbulb className="w-4 h-4 text-green-400" />
                  ) : (
                    <Icon.ChartLine className="w-4 h-4 text-blue-400" />
                  )}
                  {t.title}
                </h3>
                <p className="text-zinc-400 text-sm mt-2">Duration: {t.duration}</p>
                <p className="text-zinc-400 text-sm mt-2">Focus: {t.focus}</p>
                <p className="text-zinc-400 text-sm mt-2">Quizzes: {t.quizzes}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Icon.Rocket className="w-5 h-5 text-orange-400" />
            AI Workflow Steps
          </h2>
          <div className="space-y-6">
            {courseSystemBlueprint.workflowSteps.map((step) => (
              <div key={step.step} className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <span className="text-2xl font-bold text-zinc-600 bg-zinc-800 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                    {step.step}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium">{step.title}</h3>
                    <p className="text-zinc-400 text-sm mt-1 flex items-center gap-1.5">
                      <Icon.Terminal className="w-3.5 h-3.5" /> Tool: {step.tool}
                    </p>
                    <div className="mt-4 bg-zinc-950 border border-zinc-800 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs bg-blue-900/50 text-blue-400 px-2 py-1 rounded flex items-center gap-1">
                          <Icon.Code className="w-3 h-3" /> Prompt
                        </span>
                        <button
                          onClick={() => navigator.clipboard.writeText(step.prompt)}
                          className="text-xs text-zinc-500 hover:text-white flex items-center gap-1"
                        >
                          <Icon.Copy className="w-3 h-3" /> Copy
                        </button>
                      </div>
                      <pre className="text-sm text-green-400 whitespace-pre-wrap font-mono">
                        {step.prompt}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Icon.ClipboardCheck className="w-5 h-5 text-green-400" />
            Prompt Library
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(courseSystemBlueprint.prompts).map(([key, prompt]) => (
              <div key={key} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-400 capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <button
                    onClick={() => navigator.clipboard.writeText(prompt)}
                    className="text-xs text-zinc-500 hover:text-white flex items-center gap-1"
                  >
                    <Icon.Copy className="w-3 h-3" /> Copy
                  </button>
                </div>
                <pre className="text-sm text-green-400 whitespace-pre-wrap font-mono">
                  {prompt}
                </pre>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Icon.Shield className="w-5 h-5 text-purple-400" />
            Quality Guardrails
          </h2>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
            <ul className="space-y-2">
              {courseSystemBlueprint.guardrails.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-zinc-300">
                  <Icon.CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-3">
            <Icon.Lightbulb className="w-5 h-5 text-yellow-400" />
            How to Use This System
          </h2>
          <p className="text-zinc-400 text-sm">
            Select a language and topic, then follow the workflow steps in order. Use the prompt library
            to generate the chapter map, dual‑track lessons, videos, code examples, and quizzes. Validate
            outputs with the quality guardrails before publishing.
          </p>
        </section>
      </main>

      <footer className="border-t border-zinc-800 mt-16">
        <div className="max-w-5xl mx-auto px-6 py-8 text-center text-zinc-500 text-sm">
          <p className="flex items-center justify-center gap-2">
            <Icon.Code className="w-4 h-4" />
            AI Course Builder - Universal Course System
          </p>
          <div className="mt-2 flex justify-center gap-4">
            <Link href="/" className="hover:text-white flex items-center gap-1">
              <Icon.Home className="w-3 h-3" /> Home
            </Link>
            <Link href="/dsa-workflow" className="hover:text-white flex items-center gap-1">
              <Icon.Sitemap className="w-3 h-3" /> DSA Workflow
            </Link>
            <Link href="/personalization" className="hover:text-white flex items-center gap-1">
              <Icon.User className="w-3 h-3" /> Personalization
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
