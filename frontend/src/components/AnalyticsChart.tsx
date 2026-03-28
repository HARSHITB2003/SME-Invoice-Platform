'use client';

import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle } from 'lucide-react';

interface DataPoint {
  month: string;
  volume: number;
  delayProb: number;
}

const mockData: DataPoint[] = [
  { month: 'Jan', volume: 45000, delayProb: 12 },
  { month: 'Feb', volume: 52000, delayProb: 8 },
  { month: 'Mar', volume: 38000, delayProb: 18 },
  { month: 'Apr', volume: 61000, delayProb: 5 },
  { month: 'May', volume: 75000, delayProb: 15 },
  { month: 'Jun', volume: 82000, delayProb: 4 },
];

export default function AnalyticsChart() {
  const maxVolume = Math.max(...mockData.map(d => d.volume));

  return (
    <div className="glass p-8 rounded-2xl w-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
            <TrendingUp className="text-[var(--color-accent)]" />
            AI Cash Flow Predictions
          </h3>
          <p className="text-sm text-gray-400">Predicted invoice volume vs. payment delay risk</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <div className="w-3 h-3 bg-[var(--color-primary)] rounded-sm"></div> Volume
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <div className="w-3 h-3 bg-red-500 rounded-sm"></div> Delay Risk
          </div>
        </div>
      </div>

      <div className="h-64 flex items-end gap-4 mt-6">
        {mockData.map((data, idx) => {
          const heightPercent = (data.volume / maxVolume) * 100;
          return (
            <div key={data.month} className="flex-1 flex flex-col items-center justify-end h-full group relative">
              {/* Tooltip */}
              <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 border border-gray-700 text-white text-xs px-3 py-2 rounded-lg pointer-events-none whitespace-nowrap z-10">
                ${data.volume.toLocaleString()} <br/>
                <span className={data.delayProb > 10 ? 'text-red-400' : 'text-green-400'}>
                  {data.delayProb}% Delay Risk
                </span>
              </div>

              {/* Delay Risk Indicator */}
              {data.delayProb > 10 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + (idx * 0.1) }}
                  className="mb-2 text-red-500"
                >
                  <AlertCircle size={16} />
                </motion.div>
              )}

              {/* Bar */}
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${heightPercent}%` }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
                className="w-full bg-[var(--color-primary)] opacity-80 hover:opacity-100 rounded-t-sm relative overflow-hidden"
              >
                <div 
                  className="absolute bottom-0 w-full bg-red-500/50" 
                  style={{ height: `${data.delayProb}%` }} 
                />
              </motion.div>
              
              <span className="text-xs text-gray-400 mt-3">{data.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
