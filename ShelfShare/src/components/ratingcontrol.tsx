'use client';
import { useMemo } from 'react';

export function RatingControl({ valueQ, onChange }: { valueQ: number; onChange: (q: number) => void }) {
  // valueQ is 0..20 (quarters). Click logic uses 5 buckets * 4 quarters.
  const full = Math.floor(valueQ / 4);
  const partial = valueQ % 4; // 0..3

  const boxes = useMemo(() => Array.from({ length: 5 }), []);

  return (
    <div className="flex items-center gap-1" role="slider" aria-valuemin={0} aria-valuemax={20} aria-valuenow={valueQ}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(Math.min(20, valueQ + 1));
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(Math.max(0, valueQ - 1));
      }}
    >
      {boxes.map((_, i) => {
        const state = i < full ? 'full' : i === full && partial > 0 ? 'partial' : 'empty';
        return (
          <button
            key={i}
            className="w-6 h-6 rounded-md border border-gray-300 dark:border-gray-700 relative overflow-hidden"
            onClick={() => onChange(Math.min(20, (i + 1) * 4))}
            onContextMenu={(e) => { e.preventDefault(); onChange(Math.max(0, i * 4)); }}
            aria-label={`Set rating to ${(i + 1)}`}
            title="Left click to fill, right click to clear"
          >
            {state !== 'empty' && (
              <div
                className="absolute inset-0 bg-gray-800 dark:bg-gray-100"
                style={{ width: state === 'full' ? '100%' : `${(partial / 4) * 100}%` }}
              />
            )}
          </button>
        );
      })}
      <span className="ml-2 text-xs text-gray-600 dark:text-gray-300">{(valueQ / 4).toFixed(2)}</span>
    </div>
  );
}