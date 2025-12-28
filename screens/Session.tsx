
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useFitness } from '../FitnessContext';
import { 
  X, 
  Pause, 
  Play, 
  ChevronRight, 
  SkipForward, 
  CheckCircle2,
  Trophy,
  Volume2
} from 'lucide-react';
import { SessionPhase } from '../types';

const Session: React.FC = () => {
  const { activeWorkout, completeWorkout } = useFitness();
  const [phase, setPhase] = useState<SessionPhase>(SessionPhase.COUNTDOWN);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [timer, setTimer] = useState(5);
  const [isPaused, setIsPaused] = useState(false);
  const [currentSet, setCurrentSet] = useState(1);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState<'easy' | 'perfect' | 'hard'>('perfect');
  
  const timerRef = useRef<number | null>(null);

  const currentExercise = activeWorkout?.exercises[exerciseIndex];
  const nextExercise = activeWorkout?.exercises[exerciseIndex + 1];

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const beep = useCallback((freq = 440) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {}
  }, []);

  const nextPhase = useCallback(() => {
    if (phase === SessionPhase.COUNTDOWN) {
      setPhase(SessionPhase.EXERCISE);
      setTimer(currentExercise?.baseDuration || 60);
      speak(`Next exercise: ${currentExercise?.name}`);
    } else if (phase === SessionPhase.EXERCISE) {
      if (currentSet < (currentExercise?.sets || 1)) {
        setPhase(SessionPhase.REST);
        setTimer(currentExercise?.rest || 60);
        speak(`Rest time.`);
      } else {
        if (exerciseIndex < (activeWorkout?.exercises.length || 0) - 1) {
          setExerciseIndex(idx => idx + 1);
          setCurrentSet(1);
          setPhase(SessionPhase.REST);
          setTimer(currentExercise?.rest || 60);
          speak(`Exercise complete. Take a rest.`);
        } else {
          setPhase(SessionPhase.COMPLETE);
          setShowSummary(true);
          speak(`Workout complete! Well done.`);
        }
      }
    } else if (phase === SessionPhase.REST) {
      if (currentSet < (currentExercise?.sets || 1)) {
        setCurrentSet(s => s + 1);
      }
      setPhase(SessionPhase.EXERCISE);
      setTimer(currentExercise?.baseDuration || 60);
      speak(`${currentExercise?.name}. Set ${currentSet}.`);
    }
  }, [phase, exerciseIndex, currentSet, activeWorkout, currentExercise, speak]);

  useEffect(() => {
    if (!isPaused && phase !== SessionPhase.COMPLETE) {
      timerRef.current = window.setInterval(() => {
        setTimer(t => {
          if (t <= 1) {
            beep(660);
            nextPhase();
            return 0;
          }
          if (t === 4 || t === 3 || t === 2) beep(440);
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, phase, nextPhase, beep]);

  if (!activeWorkout || !currentExercise) return null;

  if (showSummary) {
    return (
      <div className="fixed inset-0 z-[100] bg-white dark:bg-gray-950 p-6 flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
          <Trophy size={48} className="text-yellow-500" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-black italic uppercase tracking-tight">Workout Complete!</h1>
          <p className="text-gray-500">You crushed today's {activeWorkout.name}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl">
            <div className="text-xl font-bold">{activeWorkout.totalDuration}</div>
            <div className="text-[10px] uppercase font-bold text-gray-400">Minutes</div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl">
            <div className="text-xl font-bold">{activeWorkout.exercises.length}</div>
            <div className="text-[10px] uppercase font-bold text-gray-400">Exercises</div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl">
            <div className="text-xl font-bold">{activeWorkout.totalDuration * 7}</div>
            <div className="text-[10px] uppercase font-bold text-gray-400">Calories</div>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-wider text-gray-400">How was the difficulty?</label>
            <div className="flex gap-2">
              {(['easy', 'perfect', 'hard'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFeedback(f)}
                  className={`flex-1 py-3 rounded-xl border-2 transition-all capitalize font-bold ${feedback === f ? 'bg-blue-500 border-blue-500 text-white shadow-lg' : 'border-gray-100 dark:border-gray-800'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Overall Rating</label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map(s => (
                <button 
                  key={s} 
                  onClick={() => setRating(s)}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all ${rating >= s ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' : 'text-gray-300'}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => completeWorkout({ rating, difficultyFeedback: feedback })}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 transition-all active:scale-95"
          >
            Save & Finish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-950 text-white z-[100] flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="p-6 flex items-center justify-between z-10">
        <button onClick={() => setShowExitConfirm(true)} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
          <X size={20} />
        </button>
        <div className="text-center">
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Exercise {exerciseIndex + 1} of {activeWorkout.exercises.length}</div>
          <div className="font-bold truncate max-w-[200px]">{activeWorkout.name}</div>
        </div>
        <button onClick={() => speak(currentExercise.instructions.join(' '))} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
          <Volume2 size={20} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-12">
        <div className="relative">
          {/* Progress Ring */}
          <svg className="w-64 h-64 -rotate-90">
            <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-800" />
            <circle 
              cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="8" fill="transparent" 
              strokeDasharray={2 * Math.PI * 120}
              strokeDashoffset={2 * Math.PI * 120 * (1 - timer / (phase === SessionPhase.EXERCISE ? currentExercise.baseDuration : phase === SessionPhase.REST ? currentExercise.rest : 5))}
              className="text-blue-500 transition-all duration-1000 ease-linear"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2">
            <div className="text-7xl font-black italic">{timer}</div>
            <div className="text-sm font-bold uppercase tracking-widest text-gray-400">{phase}</div>
          </div>
        </div>

        <div className="text-center space-y-4">
          <h2 className="text-3xl font-black italic uppercase tracking-tight">{currentExercise.name}</h2>
          <div className="flex items-center justify-center gap-4 text-sm font-bold uppercase text-gray-400">
            <span>Set {currentSet} / {currentExercise.sets}</span>
            <span>•</span>
            <span>{currentExercise.reps ? `${currentExercise.reps} Reps` : `${currentExercise.baseDuration}s`}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {currentExercise.muscleGroups.map(m => (
              <span key={m} className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase">{m}</span>
            ))}
          </div>
        </div>

        <div className="w-full max-w-sm bg-white/5 rounded-3xl p-6 border border-white/10">
          <p className="text-center text-gray-300 text-sm italic">
            {phase === SessionPhase.REST && nextExercise ? `Up next: ${nextExercise.name}` : currentExercise.instructions[0]}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="p-10 flex items-center justify-center gap-8 bg-gradient-to-t from-black/50 to-transparent">
        <button className="text-gray-500 hover:text-white transition-colors">
          <SkipForward size={24} className="rotate-180" />
        </button>
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center shadow-xl shadow-blue-500/40 active:scale-95 transition-all"
        >
          {isPaused ? <Play size={32} fill="white" /> : <Pause size={32} fill="white" />}
        </button>
        <button 
          onClick={nextPhase}
          className="text-gray-500 hover:text-white transition-colors"
        >
          <SkipForward size={24} />
        </button>
      </div>

      {/* Exit Dialog */}
      {showExitConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-[110]">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 max-w-xs w-full text-center space-y-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Quit Workout?</h3>
            <p className="text-gray-500 text-sm">Your progress for this session won't be saved.</p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => window.location.reload()} // Quick hack to exit
                className="bg-red-500 text-white py-4 rounded-2xl font-bold"
              >
                Yes, Quit
              </button>
              <button 
                onClick={() => setShowExitConfirm(false)}
                className="bg-gray-100 dark:bg-gray-800 py-4 rounded-2xl font-bold text-gray-500"
              >
                No, Keep Going
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Session;
