
import React, { useState } from 'react';
import { Search, Filter, Dumbbell, Timer, Zap } from 'lucide-react';
import { EXERCISE_DATABASE } from '../constants';
import { ExerciseCategory } from '../types';

const Library: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<ExerciseCategory | 'All'>('All');

  const filteredExercises = EXERCISE_DATABASE.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        ex.muscleGroups.some(m => m.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTab = activeTab === 'All' || ex.category === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="p-6 space-y-6 max-w-2xl mx-auto">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Exercise Library</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search exercises or muscles..."
            className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All', ...Object.values(ExerciseCategory)].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-2 rounded-full font-bold text-xs whitespace-nowrap transition-all ${activeTab === tab ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-900 text-gray-500'}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1).replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredExercises.map(ex => (
          <div key={ex.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden group">
            <div className="relative h-40 bg-gray-200 dark:bg-gray-800">
              <img src={ex.imageUrl} alt={ex.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">{ex.category}</span>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-bold">{ex.name}</h3>
                <div className="flex text-yellow-500 gap-0.5">
                  {[...Array(ex.difficulty)].map((_, i) => <Zap key={i} size={12} fill="currentColor" />)}
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {ex.muscleGroups.map(m => (
                  <span key={m} className="text-[10px] bg-gray-50 dark:bg-gray-800 text-gray-500 px-2 py-0.5 rounded-md">{m}</span>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-50 dark:border-gray-800">
                <div className="flex items-center gap-1">
                  <Dumbbell size={14} />
                  <span>{ex.equipment.join(', ')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Timer size={14} />
                  <span>{ex.baseDuration}s</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Library;
