
import React, { useState } from 'react';
import { useFitness } from '../FitnessContext';
import { FitnessLevel, FitnessGoal, WorkoutLocation, Equipment } from '../types';
import { Check, ChevronRight, Activity, Target, MapPin, Wrench } from 'lucide-react';

const Onboarding: React.FC = () => {
  const { updateProfile } = useFitness();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    level: FitnessLevel.BEGINNER,
    goal: FitnessGoal.GENERAL_FITNESS,
    preferredTime: 30,
    locations: [WorkoutLocation.HOME],
    equipment: [Equipment.BODYWEIGHT],
    weeklyGoal: 3
  });

  const next = () => setStep(s => s + 1);
  const finish = () => {
    updateProfile({
      ...formData,
      streak: 0
    });
  };

  const toggleEquipment = (eq: Equipment) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.includes(eq)
        ? prev.equipment.filter(i => i !== eq)
        : [...prev.equipment, eq]
    }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">

        {/* Progress bar */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`h-1 flex-1 rounded-full transition-all duration-300 ${s <= step ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-800'}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Activity className="mx-auto text-blue-500" size={48} />
              <h1 className="text-3xl font-bold">Welcome!</h1>
              <p className="text-gray-500">Let's start by getting to know you.</p>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium">What should we call you?</label>
              <input
                type="text"
                className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border-none ring-1 ring-gray-200 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                placeholder="Name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Target className="text-blue-500" />
              Fitness Profile
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Your Current Level</label>
                <div className="grid grid-cols-1 gap-3">
                  {Object.values(FitnessLevel).map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => setFormData({ ...formData, level: lvl })}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${formData.level === lvl ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-gray-800'}`}
                    >
                      <div className="font-semibold capitalize">{lvl}</div>
                      <div className="text-xs text-gray-500">
                        {lvl === 'beginner' && "New to fitness or returning after a break"}
                        {lvl === 'intermediate' && "Work out 2-3 times per week"}
                        {lvl === 'advanced' && "Consistent training 4+ times per week"}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Wrench className="text-blue-500" />
              Equipment
            </h2>
            <p className="text-gray-500 text-sm">Select what you have access to. We'll only suggest workouts you can actually do.</p>
            <div className="grid grid-cols-2 gap-3 max-h-[40vh] overflow-y-auto pr-2">
              {Object.values(Equipment).map(eq => (
                <button
                  key={eq}
                  onClick={() => toggleEquipment(eq)}
                  className={`p-3 rounded-xl border-2 text-sm flex items-center justify-between transition-all ${formData.equipment.includes(eq) ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-gray-800'}`}
                >
                  <span className="capitalize">{eq.replace('_', ' ')}</span>
                  {formData.equipment.includes(eq) && <Check size={16} className="text-blue-500" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Daily Commitment</h2>
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-sm font-medium">Preferred workout duration</label>
                <div className="grid grid-cols-4 gap-2">
                  {[15, 30, 45, 60].map(m => (
                    <button
                      key={m}
                      onClick={() => setFormData({ ...formData, preferredTime: m })}
                      className={`p-3 rounded-xl border-2 text-sm transition-all ${formData.preferredTime === m ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-gray-800'}`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-sm font-medium">Workouts per week</label>
                <input
                  type="range" min="1" max="7"
                  className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  value={formData.weeklyGoal}
                  onChange={e => setFormData({ ...formData, weeklyGoal: parseInt(e.target.value) })}
                />
                <div className="text-center font-bold text-2xl text-blue-500">{formData.weeklyGoal} days</div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 flex gap-3">
          {step > 1 && (
            <button
              onClick={() => setStep(s => s - 1)}
              className="flex-1 py-4 px-6 border border-gray-200 dark:border-gray-700 rounded-2xl font-semibold text-gray-500"
            >
              Back
            </button>
          )}
          <button
            onClick={step === 4 ? finish : next}
            className="flex-[2] py-4 px-6 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 transition-all active:scale-95"
          >
            {step === 4 ? 'Let\'s Go!' : 'Continue'}
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
