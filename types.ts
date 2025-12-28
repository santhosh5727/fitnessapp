
export enum FitnessLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced'
}

export enum FitnessGoal {
  WEIGHT_LOSS = 'weight_loss',
  BUILD_MUSCLE = 'build_muscle',
  ENDURANCE = 'endurance',
  GENERAL_FITNESS = 'general_fitness'
}

export enum WorkoutLocation {
  HOME = 'home',
  GYM = 'gym',
  OUTDOOR = 'outdoor'
}

export enum Equipment {
  BODYWEIGHT = 'bodyweight',
  DUMBBELLS = 'dumbbells',
  BARBELLS = 'barbells',
  KETTLEBELLS = 'kettlebells',
  RESISTANCE_BANDS = 'bands',
  PULL_UP_BAR = 'pullup_bar',
  BENCH = 'bench'
}

export enum ExerciseCategory {
  STRENGTH = 'strength',
  CARDIO = 'cardio',
  FLEXIBILITY = 'flexibility',
  CORE = 'core',
  WARMUP = 'warmup',
  COOL_DOWN = 'cool_down'
}

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  muscleGroups: string[];
  equipment: Equipment[];
  difficulty: 1 | 2 | 3;
  baseDuration: number; // seconds
  instructions: string[];
  imageUrl?: string;
}

export interface WorkoutExercise extends Exercise {
  sets: number;
  reps?: number;
  duration?: number;
  rest: number;
}

export interface Workout {
  id: string;
  name: string;
  exercises: WorkoutExercise[];
  totalDuration: number; // minutes
  difficulty: number;
  reasoning: string;
  createdAt: string;
}

export interface WorkoutHistory {
  id: string;
  workoutId: string;
  date: string;
  duration: number;
  rating: number; // 1-5
  difficultyFeedback: 'easy' | 'perfect' | 'hard';
  completedExercises: string[];
  caloriesBurned: number;
}

export interface UserProfile {
  name: string;
  level: FitnessLevel;
  goal: FitnessGoal;
  preferredTime: number; // minutes
  locations: WorkoutLocation[];
  equipment: Equipment[];
  weeklyGoal: number;
  streak: number;
  lastWorkoutDate?: string;
}

export enum SessionPhase {
  COUNTDOWN = 'countdown',
  EXERCISE = 'exercise',
  REST = 'rest',
  COMPLETE = 'complete'
}

export interface WorkoutSession {
  activeWorkout: Workout | null;
  currentExerciseIndex: number;
  timerState: number;
  phase: SessionPhase;
  isPaused: boolean;
}
