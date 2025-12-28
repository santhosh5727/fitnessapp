
import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, Workout, WorkoutHistory, FitnessLevel, FitnessGoal, Equipment, WorkoutLocation } from './types';
import { generateWorkout } from './services/aiEngine';

interface FitnessContextType {
  profile: UserProfile | null;
  history: WorkoutHistory[];
  workouts: Workout[];
  activeWorkout: Workout | null;
  updateProfile: (profile: UserProfile) => void;
  addHistory: (h: WorkoutHistory) => void;
  startWorkout: (w: Workout) => void;
  completeWorkout: (feedback: { rating: number; difficultyFeedback: 'easy' | 'perfect' | 'hard' }) => void;
  generateNewWorkout: (options?: any) => Workout;
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('ff_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [history, setHistory] = useState<WorkoutHistory[]>(() => {
    const saved = localStorage.getItem('ff_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);

  useEffect(() => {
    if (profile) localStorage.setItem('ff_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('ff_history', JSON.stringify(history));
  }, [history]);

  const updateProfile = (p: UserProfile) => setProfile(p);

  const addHistory = (h: WorkoutHistory) => {
    setHistory(prev => [...prev, h]);
    if (profile) {
      const today = new Date().toISOString().split('T')[0];
      const last = profile.lastWorkoutDate?.split('T')[0];
      let newStreak = profile.streak;
      
      if (last !== today) {
        // Simple streak logic
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (last === yesterday.toISOString().split('T')[0]) {
          newStreak += 1;
        } else {
          newStreak = 1;
        }
      }

      setProfile({
        ...profile,
        streak: newStreak,
        lastWorkoutDate: new Date().toISOString()
      });
    }
  };

  const startWorkout = (w: Workout) => setActiveWorkout(w);

  const completeWorkout = (feedback: { rating: number; difficultyFeedback: 'easy' | 'perfect' | 'hard' }) => {
    if (!activeWorkout) return;
    
    const record: WorkoutHistory = {
      id: Math.random().toString(36).substr(2, 9),
      workoutId: activeWorkout.id,
      date: new Date().toISOString(),
      duration: activeWorkout.totalDuration,
      rating: feedback.rating,
      difficultyFeedback: feedback.difficultyFeedback,
      completedExercises: activeWorkout.exercises.map(e => e.id),
      caloriesBurned: activeWorkout.totalDuration * 7 // placeholder
    };

    addHistory(record);
    setActiveWorkout(null);
  };

  const generateNewWorkout = (options?: any) => {
    if (!profile) throw new Error("Profile required");
    return generateWorkout(profile, history, options);
  };

  return (
    <FitnessContext.Provider value={{ 
      profile, history, workouts: [], activeWorkout, 
      updateProfile, addHistory, startWorkout, completeWorkout, generateNewWorkout 
    }}>
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitness = () => {
  const context = useContext(FitnessContext);
  if (!context) throw new Error("useFitness must be used within FitnessProvider");
  return context;
};
