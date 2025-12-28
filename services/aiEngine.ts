
import { 
  UserProfile, 
  Workout, 
  WorkoutExercise, 
  Exercise, 
  FitnessLevel, 
  WorkoutHistory, 
  ExerciseCategory,
  FitnessGoal
} from '../types';
import { EXERCISE_DATABASE } from '../constants';

export const generateWorkout = (
  profile: UserProfile, 
  history: WorkoutHistory[],
  options?: { timeOverride?: number; locationOverride?: string; focus?: string }
): Workout => {
  const availableTime = options?.timeOverride || profile.preferredTime;
  const targetDifficulty = profile.level === FitnessLevel.BEGINNER ? 1 : profile.level === FitnessLevel.INTERMEDIATE ? 2 : 3;

  // 1. Filter exercises based on equipment and difficulty tolerance
  let filtered = EXERCISE_DATABASE.filter(ex => {
    const hasEquipment = ex.equipment.every(eq => profile.equipment.includes(eq));
    const difficultyMatch = Math.abs(ex.difficulty - targetDifficulty) <= 1;
    return hasEquipment && difficultyMatch;
  });

  // 2. Adaptation Logic based on recent history
  const recentHistory = history.slice(-3);
  const tooHardCount = recentHistory.filter(h => h.difficultyFeedback === 'hard').length;
  const tooEasyCount = recentHistory.filter(h => h.difficultyFeedback === 'easy').length;

  let intensityModifier = 1.0;
  let adaptationReason = "";

  if (tooHardCount >= 2) {
    intensityModifier = 0.8;
    adaptationReason = "We've scaled back intensity as your recent workouts were quite challenging. Focus on recovery today.";
  } else if (tooEasyCount >= 2) {
    intensityModifier = 1.2;
    adaptationReason = "You've been crushing it! Increasing intensity slightly to keep you progressing.";
  }

  // Check for missed workouts (more than 3 days)
  if (profile.lastWorkoutDate) {
    const lastDate = new Date(profile.lastWorkoutDate);
    const diff = (Date.now() - lastDate.getTime()) / (1000 * 60 * 60 * 24);
    if (diff > 3) {
      intensityModifier = 0.85;
      adaptationReason = "Welcome back! Since you missed a few days, we're starting with a moderate session to get you back in the flow.";
    }
  }

  // 3. Selection Strategy based on goal
  const selected: WorkoutExercise[] = [];
  let currentDuration = 0;

  // Add Warmup
  const warmups = filtered.filter(ex => ex.category === ExerciseCategory.WARMUP);
  if (warmups.length > 0) {
    const w = warmups[0];
    selected.push({ ...w, sets: 1, duration: 300, rest: 0 });
    currentDuration += 5;
  }

  // Core workout selection
  const pool = filtered.filter(ex => ex.category !== ExerciseCategory.WARMUP && ex.category !== ExerciseCategory.COOL_DOWN);
  const shuffled = [...pool].sort(() => 0.5 - Math.random());

  for (const ex of shuffled) {
    if (currentDuration >= availableTime - 5) break;

    const baseSets = profile.level === FitnessLevel.BEGINNER ? 2 : 3;
    const finalSets = Math.max(1, Math.round(baseSets * intensityModifier));
    const rest = profile.level === FitnessLevel.BEGINNER ? 90 : 60;
    
    selected.push({
      ...ex,
      sets: finalSets,
      reps: ex.category === ExerciseCategory.STRENGTH ? (profile.goal === FitnessGoal.BUILD_MUSCLE ? 10 : 15) : undefined,
      duration: ex.category === ExerciseCategory.CARDIO || ex.category === ExerciseCategory.CORE ? 45 : undefined,
      rest
    });

    // Roughly calculate time: (duration per set + rest) * sets
    const timePerSet = 60 + rest; // approx
    currentDuration += (timePerSet * finalSets) / 60;
  }

  // Reasoning generation
  const reasoning = adaptationReason || `This ${availableTime}-minute session is tailored for your ${profile.level} level. Focusing on ${profile.goal.replace('_', ' ')} through a mix of ${Array.from(new Set(selected.map(s => s.category))).join(' and ')} movements.`;

  return {
    id: Math.random().toString(36).substr(2, 9),
    name: `AI Flow: ${profile.goal.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}`,
    exercises: selected,
    totalDuration: Math.round(currentDuration),
    difficulty: targetDifficulty,
    reasoning,
    createdAt: new Date().toISOString()
  };
};
