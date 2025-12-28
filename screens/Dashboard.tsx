
import React, { useMemo } from 'react';
import { useFitness } from '../FitnessContext';
import { 
  Zap, 
  Flame, 
  Clock, 
  ChevronRight, 
  Play, 
  RotateCcw, 
  Trophy,
  Activity,
  Calendar
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { profile, history, generateNewWorkout, startWorkout } = useFitness();

  const todayWorkout = useMemo(() => {
    return generateNewWorkout();
  }, [profile, history]);

  const stats = useMemo(() => {
    const weekWorkouts = history.filter(h => {
      const d = new Date(h.date);
      const now = new Date();
      return (now.getTime() - d.getTime()) < (7 * 24 * 60 * 60 * 1000);
    });

    return {
      completed: history.length,
      weekMins: weekWorkouts.reduce((acc, h) => acc + h.duration, 0),
      streak: profile?.streak || 0,
      weekCount: weekWorkouts.length
    };
  }, [history, profile]);

  return (
    <div className="p-6 space-y-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Hey, {profile?.name}! 👋</h1>
          <p className="text-gray-500 text-sm">Let's hit your goal today.</p>
        </div>
        <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-2xl flex items-center gap-2 border border-orange-200 dark:border-orange-800">
          <Flame className="text-orange-500 fill-orange-500" size={20} />
          <span className="font-bold text-orange-700 dark:text-orange-400">{stats.streak} day streak</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: stats.completed, icon: Trophy, color: 'text-yellow-500' },
          { label: 'Active Min', value: stats.weekMins, icon: Clock, color: 'text-blue-500' },
          { label: 'This Week', value: `${stats.weekCount}/${profile?.weeklyGoal}`, icon: Activity, color: 'text-green-500' },
          { label: 'Avg Rating', value: '4.8', icon: Zap, color: 'text-purple-500' },
        ].map((item, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
            <item.icon className={item.color} size={18} />
            <div className="text-xl font-bold">{item.value}</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">{item.label}</div>
          </div>
        ))}
      </div>

      {/* Today's Workout */}
      <div className="relative overflow-hidden bg-blue-600 rounded-3xl text-white p-6 space-y-6 shadow-xl shadow-blue-500/20">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
        <div className="relative space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Today's Focus</span>
              <h2 className="text-2xl font-bold">{todayWorkout.name}</h2>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xl font-bold">{todayWorkout.totalDuration}m</span>
              <span className="text-xs opacity-80">Estimated</span>
            </div>
          </div>
          
          <div className="bg-black/10 rounded-2xl p-4 border border-white/10">
            <p className="text-sm italic leading-relaxed">
              "{todayWorkout.reasoning}"
            </p>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={() => startWorkout(todayWorkout)}
              className="flex-1 bg-white text-blue-600 py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors active:scale-95"
            >
              <Play size={20} fill="currentColor" />
              Start Workout
            </button>
            <button className="p-4 bg-white/20 rounded-2xl hover:bg-white/30 transition-all active:scale-95">
              <RotateCcw size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Recent History */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg">History</h3>
          <button className="text-blue-500 text-sm font-semibold">See All</button>
        </div>
        {history.length === 0 ? (
          <div className="bg-gray-100 dark:bg-gray-900/50 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl p-8 text-center space-y-2">
            <p className="text-gray-500">No workouts yet. Start your journey!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.slice(-3).reverse().map((h, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
                    <Calendar size={18} className="text-blue-500" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Workout Completed</div>
                    <div className="text-xs text-gray-500">{new Date(h.date).toLocaleDateString()} • {h.duration}m</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <span className="text-sm font-bold">{h.rating}</span>
                  <Trophy size={14} fill="currentColor" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 pb-4">
        <button className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-900 rounded-2xl font-bold text-sm group transition-all">
          <span>Schedule</span>
          <Calendar className="text-gray-400 group-hover:text-blue-500 transition-colors" />
        </button>
        <button className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-900 rounded-2xl font-bold text-sm group transition-all">
          <span>Favorites</span>
          <Flame className="text-gray-400 group-hover:text-orange-500 transition-colors" />
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
