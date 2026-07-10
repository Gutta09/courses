'use client';

import { useState, useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

interface HeatmapDay {
  date: string;
  count: number;
}

interface InteractiveHeatmapProps {
  data: HeatmapDay[];
}

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export default function InteractiveHeatmap({ data }: InteractiveHeatmapProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  // Render the calendar only after hydration since it depends on the client's clock
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);

  // Create a map of dates to counts for faster lookup
  const dataMap = new Map(data.map((d) => [d.date, d.count]));

  const getColorForCount = (count: number): string => {
    if (count === 0) return '#e5e7eb';
    if (count < 2) return '#15803d'; // green-700
    if (count < 4) return '#22c55e'; // green-500
    return '#4ade80'; // green-400
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  // Monday-first grid: Sunday (0) wraps to column 7
  const firstDayOfWeek = new Date(year, month, 1).getDay() || 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: ({ date: string; count: number } | null)[] = [];
  for (let i = 1; i < firstDayOfWeek; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    cells.push({ date: dateStr, count: dataMap.get(dateStr) || 0 });
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const prevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  if (!isClient) {
    return (
      <div className="w-full bg-white rounded-lg border border-gray-200 p-4">
        <div className="h-32 bg-gray-100 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="w-full">
      <style>{`
        .heatmap-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          background-color: transparent;
        }

        .heatmap-header {
          padding-top: 1.5rem;
          display: flex;
          justify-items: center;
          align-items: center;
          font-size: 1.5rem;
          gap: 1.5rem;
        }

        .heatmap-header button {
          display: flex;
          justify-items: center;
          align-items: center;
          background: none;
          color: #374151;
          width: 2.5rem;
          height: 2rem;
          border: none;
          padding: 0 0.75rem;
          cursor: pointer;
          transition: opacity 0.2s;
        }

        .heatmap-header button:hover {
          opacity: 0.8;
        }

        .heatmap-header h1 {
          color: #374151;
          text-align: center;
          margin: 0;
          min-width: 200px;
        }

        .heatmap-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.5rem;
          padding: 1rem;
          background-color: transparent;
        }

        .heatmap-cell {
          width: 100%;
          aspect-ratio: 1 / 1;
          background-color: #e5e7eb;
          border-radius: 4px;
          cursor: pointer;
          transition: transform 0.1s, box-shadow 0.2s;
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.06);
        }

        .heatmap-cell:hover {
          transform: scale(1.15);
          box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.4);
        }

        .heatmap-cell-empty {
          width: 100%;
          aspect-ratio: 1 / 1;
          background-color: transparent;
        }

        .heatmap-legend {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: #6b7280;
          margin-top: 1rem;
        }

        .heatmap-legend-item {
          width: 12px;
          height: 12px;
          border-radius: 3px;
          border: 1px solid rgba(0, 0, 0, 0.06);
        }
      `}</style>

      <div className="heatmap-container">
        <div className="heatmap-header">
          <button onClick={prevMonth} title="Previous month">
            <svg
              aria-hidden="true"
              fill="#374151"
              stroke="#374151"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </button>
          <h1>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h1>
          <button onClick={nextMonth} title="Next month">
            <svg
              aria-hidden="true"
              fill="#374151"
              stroke="#374151"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </button>
        </div>

        <div className="heatmap-grid">
          {cells.map((cell, i) =>
            cell ? (
              <div
                key={cell.date}
                className="heatmap-cell"
                style={{ backgroundColor: getColorForCount(cell.count) }}
                title={`${cell.date}: ${cell.count} activities`}
                data-date={cell.date}
                data-count={cell.count}
              ></div>
            ) : (
              <div key={`empty-${i}`} className="heatmap-cell-empty"></div>
            )
          )}
        </div>

        <div className="heatmap-legend">
          <span>Less</span>
          <div className="heatmap-legend-item" style={{ backgroundColor: '#e5e7eb' }}></div>
          <div className="heatmap-legend-item" style={{ backgroundColor: '#15803d' }}></div>
          <div className="heatmap-legend-item" style={{ backgroundColor: '#22c55e' }}></div>
          <div className="heatmap-legend-item" style={{ backgroundColor: '#4ade80' }}></div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
