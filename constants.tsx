
import { Exercise, ExerciseCategory, Equipment } from './types';

export const EXERCISE_DATABASE: Exercise[] = [
  // STRENGTH
  {
    id: 'pushup',
    name: 'Push Ups',
    category: ExerciseCategory.STRENGTH,
    muscleGroups: ['Chest', 'Triceps', 'Shoulders'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 1,
    baseDuration: 60,
    instructions: ['Place hands shoulder-width apart.', 'Keep core tight.', 'Lower chest to floor.', 'Push back up.'],
    imageUrl: 'https://picsum.photos/seed/pushup/400/300'
  },
  {
    id: 'db_bench_press',
    name: 'Dumbbell Bench Press',
    category: ExerciseCategory.STRENGTH,
    muscleGroups: ['Chest', 'Triceps'],
    equipment: [Equipment.DUMBBELLS, Equipment.BENCH],
    difficulty: 2,
    baseDuration: 60,
    instructions: ['Lie on bench.', 'Press dumbbells up.', 'Lower slowly to chest level.'],
    imageUrl: 'https://picsum.photos/seed/benchpress/400/300'
  },
  {
    id: 'squat',
    name: 'Bodyweight Squats',
    category: ExerciseCategory.STRENGTH,
    muscleGroups: ['Quads', 'Glutes', 'Hamstrings'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 1,
    baseDuration: 60,
    instructions: ['Feet shoulder-width apart.', 'Hips back and down.', 'Keep chest up.', 'Stand back up.'],
    imageUrl: 'https://picsum.photos/seed/squat/400/300'
  },
  {
    id: 'goblet_squat',
    name: 'Goblet Squats',
    category: ExerciseCategory.STRENGTH,
    muscleGroups: ['Quads', 'Glutes'],
    equipment: [Equipment.DUMBBELLS, Equipment.KETTLEBELLS],
    difficulty: 2,
    baseDuration: 60,
    instructions: ['Hold weight at chest.', 'Squat deep.', 'Drive through heels.'],
    imageUrl: 'https://picsum.photos/seed/goblet/400/300'
  },
  {
    id: 'pullup',
    name: 'Pull Ups',
    category: ExerciseCategory.STRENGTH,
    muscleGroups: ['Lats', 'Biceps', 'Back'],
    equipment: [Equipment.PULL_UP_BAR],
    difficulty: 3,
    baseDuration: 45,
    instructions: ['Grip bar wider than shoulders.', 'Pull chin above bar.', 'Lower with control.'],
    imageUrl: 'https://picsum.photos/seed/pullup/400/300'
  },
  {
    id: 'lunges',
    name: 'Walking Lunges',
    category: ExerciseCategory.STRENGTH,
    muscleGroups: ['Quads', 'Glutes'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 2,
    baseDuration: 60,
    instructions: ['Step forward.', 'Lower back knee.', 'Alternate legs.'],
    imageUrl: 'https://picsum.photos/seed/lunges/400/300'
  },
  // CARDIO
  {
    id: 'jumping_jacks',
    name: 'Jumping Jacks',
    category: ExerciseCategory.CARDIO,
    muscleGroups: ['Full Body'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 1,
    baseDuration: 45,
    instructions: ['Jump and spread legs.', 'Clap hands above head.', 'Jump back.'],
    imageUrl: 'https://picsum.photos/seed/jacks/400/300'
  },
  {
    id: 'burpees',
    name: 'Burpees',
    category: ExerciseCategory.CARDIO,
    muscleGroups: ['Full Body'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 3,
    baseDuration: 60,
    instructions: ['Squat down.', 'Kick feet back.', 'Do a push up.', 'Jump up.'],
    imageUrl: 'https://picsum.photos/seed/burpee/400/300'
  },
  {
    id: 'mountain_climbers',
    name: 'Mountain Climbers',
    category: ExerciseCategory.CARDIO,
    muscleGroups: ['Core', 'Shoulders'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 2,
    baseDuration: 45,
    instructions: ['Plank position.', 'Drive knees to chest.', 'Alternate quickly.'],
    imageUrl: 'https://picsum.photos/seed/climbers/400/300'
  },
  // CORE
  {
    id: 'plank',
    name: 'Plank',
    category: ExerciseCategory.CORE,
    muscleGroups: ['Abs', 'Obliques'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 1,
    baseDuration: 60,
    instructions: ['Forearms on floor.', 'Body in straight line.', 'Hold position.'],
    imageUrl: 'https://picsum.photos/seed/plank/400/300'
  },
  {
    id: 'leg_raises',
    name: 'Leg Raises',
    category: ExerciseCategory.CORE,
    muscleGroups: ['Lower Abs'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 2,
    baseDuration: 45,
    instructions: ['Lie on back.', 'Raise legs to 90 degrees.', 'Lower slowly.'],
    imageUrl: 'https://picsum.photos/seed/legraise/400/300'
  },
  // FLEXIBILITY
  {
    id: 'downward_dog',
    name: 'Downward Dog',
    category: ExerciseCategory.FLEXIBILITY,
    muscleGroups: ['Hamstrings', 'Shoulders'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 1,
    baseDuration: 45,
    instructions: ['Hands and feet on floor.', 'Hips high.', 'Heels to floor.'],
    imageUrl: 'https://picsum.photos/seed/yoga1/400/300'
  },
  {
    id: 'cobra_stretch',
    name: 'Cobra Stretch',
    category: ExerciseCategory.FLEXIBILITY,
    muscleGroups: ['Abs', 'Back'],
    equipment: [Equipment.BODYWEIGHT],
    difficulty: 1,
    baseDuration: 30,
    instructions: ['Lie on stomach.', 'Push upper body up.', 'Look up.'],
    imageUrl: 'https://picsum.photos/seed/yoga2/400/300'
  }
];

export const BADGES = [
  { id: 'first', name: 'First Workout', icon: '🎯', description: 'Completed your first session' },
  { id: 'streak3', name: '3-Day Streak', icon: '🔥', description: 'Stayed consistent for 3 days' },
  { id: 'early_bird', name: 'Early Bird', icon: '🌅', description: 'Worked out before 8 AM' },
  { id: 'pro', name: 'Pro Athlete', icon: '👑', description: 'Completed 50 workouts' }
];
