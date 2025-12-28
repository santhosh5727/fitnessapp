
import React from 'react';
import { useFitness } from '../FitnessContext';
import { 
  User, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  Moon,
  Trash2
} from 'lucide-react';

const SettingsScreen: React.FC = () => {
  const { profile, updateProfile } = useFitness();

  const handleLogout = () => {
    if (confirm('Clear all data and restart onboarding?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="p-6 space-y-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
          {profile?.name?.charAt(0) || 'U'}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{profile?.name}</h1>
          <p className="text-gray-500 text-sm">Member since {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        </div>
      </div>

      <div className="space-y-6">
        {[
          { icon: User, label: 'Profile Settings', sub: 'Goals, Level, Equipment' },
          { icon: Bell, label: 'Notifications', sub: 'Workout reminders, Streaks' },
          { icon: Moon, label: 'Appearance', sub: 'Dark mode, Accent colors' },
          { icon: Shield, label: 'Privacy & Safety', sub: 'Data management' },
          { icon: HelpCircle, label: 'Support', sub: 'FAQ, Contact us' },
        ].map((item, i) => (
          <button key={i} className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:scale-[1.01] active:scale-95 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-500">
                <item.icon size={20} />
              </div>
              <div className="text-left">
                <div className="font-bold text-sm">{item.label}</div>
                <div className="text-[10px] text-gray-400">{item.sub}</div>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </button>
        ))}
      </div>

      <div className="pt-8 space-y-4">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 dark:bg-red-900/10 text-red-500 rounded-2xl font-bold text-sm border border-red-100 dark:border-red-900/30 hover:bg-red-100 transition-all"
        >
          <Trash2 size={18} />
          Reset All Data
        </button>
        <div className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          Fit Flow AI v1.0.0
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
