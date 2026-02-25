'use client';

import { Icon } from './Icons';

interface UncoveredTopic {
  number: number;
  topic: string;
  suggested: boolean;
}

interface CoverageStats {
  totalTopics: number;
  coveredTopics: number;
  uncoveredTopics: UncoveredTopic[];
  coveragePercentage: number;
}

interface CoverageReportProps {
  stats: CoverageStats;
}

export default function CoverageReport({ stats }: CoverageReportProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">Content Coverage Analysis</h3>
        <p className="text-zinc-400 text-sm">AI analyzed your syllabus and found videos for topics</p>
      </div>

      {/* Coverage Percentage */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white font-semibold">Coverage Rate</span>
          <span className="text-2xl font-bold text-green-400">{stats.coveragePercentage}%</span>
        </div>
        <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
          <div
            className="bg-green-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${stats.coveragePercentage}%` }}
          />
        </div>
        <p className="text-zinc-400 text-sm mt-2">
          {stats.coveredTopics} out of {stats.totalTopics} topics covered
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-zinc-800 rounded-lg p-4 text-center border border-zinc-700">
          <Icon.BookOpen className="w-6 h-6 text-blue-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">{stats.totalTopics}</p>
          <p className="text-zinc-400 text-xs mt-1">Total Topics</p>
        </div>
        <div className="bg-zinc-800 rounded-lg p-4 text-center border border-zinc-700">
          <Icon.CheckCircle className="w-6 h-6 text-green-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">{stats.coveredTopics}</p>
          <p className="text-zinc-400 text-xs mt-1">Covered</p>
        </div>
        <div className="bg-zinc-800 rounded-lg p-4 text-center border border-zinc-700">
          <Icon.ExclamationCircle className="w-6 h-6 text-orange-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-white">{stats.uncoveredTopics.length}</p>
          <p className="text-zinc-400 text-xs mt-1">Needs Coverage</p>
        </div>
      </div>

      {/* Uncovered Topics */}
      {stats.uncoveredTopics.length > 0 && (
        <div>
          <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
            <Icon.ExclamationCircle className="w-4 h-4 text-orange-400" />
            Topics Needing Video Coverage ({stats.uncoveredTopics.length})
          </h4>
        <div className="bg-orange-900/20 border border-orange-700/50 rounded-lg p-4 mb-4">
          <p className="text-orange-300 text-sm">
            AI couldn't find suitable videos for these topics. Consider these options:
          </p>
          <ul className="mt-3 space-y-2 text-sm text-orange-200">
            <li>• Search manually on YouTube for alternative videos</li>
            <li>• Provide more specific topic names or keywords</li>
            <li>• Consider creating custom video content for these topics</li>
          </ul>
        </div>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {stats.uncoveredTopics.map((topic) => (
              <div
                key={topic.number}
                className="flex items-start gap-3 bg-zinc-800/50 rounded-lg p-3 text-sm"
              >
                <span className="text-orange-400 font-semibold shrink-0 w-6">{topic.number}.</span>
                <span className="text-zinc-300">{topic.topic}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {stats.uncoveredTopics.length === 0 && (
        <div className="bg-green-900/20 border border-green-700/50 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Icon.CheckCircle className="w-6 h-6 text-green-400" />
            <div>
              <p className="text-green-300 font-semibold">Perfect Coverage!</p>
              <p className="text-green-200 text-sm">All topics in your syllabus have video resources available.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
