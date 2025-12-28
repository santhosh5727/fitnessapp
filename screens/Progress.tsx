
import React, { useMemo } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { useFitness } from '../FitnessContext';
import { Trophy, Zap, Target, Flame } from 'lucide-react';
import { BADGES } from '../constants';

const Progress: React.FC = () => {
  const { history, profile } = useFitness();

  const chartData = useMemo(() => {
    // Last 7 days aggregation
    const days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    return days.map(day => {
      const dayHistory = history.filter(h => h.date.split('T')[0] === day);
      return {
        date: day.split('-').slice(1).join('/'),
        minutes: dayHistory.reduce((acc, h) => acc + h.duration, 0),
        workouts: dayHistory.length
      };
    });
  }, [history]);

  const stats = useMemo(() => ({
    totalWorkouts: history.length,
    activeDays: new Set(history.map(h => h.date.split('T')[0])).size,
    avgRating: (history.reduce((acc, h) => acc + h.rating, 0) / (history.length || 1)).toFixed(1),
    totalCals: history.reduce((acc, h) => acc + h.caloriesBurned, 0)
  }), [history]);

  return (
    <div className="p-6 space-y-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">Progress</h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-500 rounded-2xl p-4 text-white space-y-2">
          <Trophy size={20} className="text-blue-100" />
          <div className="text-2xl font-bold">{stats.totalWorkouts}</div>
          <div className="text-[10px] uppercase font-bold opacity-80">Total Workouts</div>
        </div>
        <div className="bg-orange-500 rounded-2xl p-4 text-white space-y-2">
          <Flame size={20} className="text-orange-100" />
          <div className="text-2xl font-bold">{profile?.streak || 0}</div>
          <div className="text-[10px] uppercase font-bold opacity-80">Current Streak</div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-bold">Activity This Week</h3>
          <span className="text-xs text-gray-400">Minutes Per Day</span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888820" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="minutes" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.minutes > 0 ? '#3b82f6' : '#e5e7eb'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg">Badges & Milestones</h3>
        <div className="grid grid-cols-2 gap-4">
          {BADGES.map(badge => {
            const unlocked = (badge.id === 'first' && history.length > 0) || 
                             (badge.id === 'streak3' && (profile?.streak || 0) >= 3);
            return (
              <div key={badge.id} className={`p-4 rounded-3xl border-2 flex items-center gap-4 transition-all ${unlocked ? 'border-blue-500 bg-white dark:bg-gray-900 shadow-lg shadow-blue-500/10' : 'border-gray-100 dark:border-gray-800 opacity-40 grayscale'}`}>
                <div className="text-3xl">{badge.icon}</div>
                <div>
                  <div className="font-bold text-sm">{badge.name}</div>
                  <div className="text-[10px] text-gray-500">{badge.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Progress;
