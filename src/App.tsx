import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SURPRISE_CONFIG, type QuizOption } from './config/surpriseConfig';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useMusic } from './hooks/useMusic';
import {
  createSessionId,
  isSheetSyncEnabled,
  submitToGoogleSheet,
} from './utils/submitAnswers';
import { StarryBackground } from './components/StarryBackground';
import { MusicToggle } from './components/MusicToggle';
import { ScrollProgress } from './components/ScrollProgress';
import { WelcomeSection } from './components/WelcomeSection';
import { StoryTimeline } from './components/StoryTimeline';
import { LittleThingsSection } from './components/LittleThingsSection';
import { QuizSection, type QuizAnswers } from './components/QuizSection';
import { WishesLetter } from './components/WishesLetter';
import { SpecialDateCard } from './components/SpecialDateCard';
import { FinalSection } from './components/FinalSection';

interface SurpriseProgress {
  sessionId: string;
  hasOpened: boolean;
  quizCompleted: boolean;
  manifestedDate: boolean;
  answers: QuizAnswers;
}

const INITIAL_PROGRESS: SurpriseProgress = {
  sessionId: '',
  hasOpened: false,
  quizCompleted: false,
  manifestedDate: false,
  answers: {},
};

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [progress, setProgress, resetProgress] = useLocalStorage<SurpriseProgress>(
    SURPRISE_CONFIG.storageKey,
    INITIAL_PROGRESS
  );
  const [replayVersion, setReplayVersion] = useState(0);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const { isPlaying, toggle: toggleMusic } = useMusic();

  const hasSavedProgress =
    progress.hasOpened ||
    progress.quizCompleted ||
    Object.keys(progress.answers).length > 0;

  const handleOpenSurprise = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasOpened: true }));
    window.setTimeout(() => {
      scrollToSection('story');
    }, 120);
  }, [setProgress]);

  const handleResume = useCallback(() => {
    if (!progress.hasOpened) {
      setProgress((prev) => ({ ...prev, hasOpened: true }));
    }

    window.setTimeout(() => {
      if (progress.manifestedDate) {
        scrollToSection('finale');
      } else if (progress.quizCompleted) {
        scrollToSection('wishes');
      } else if (Object.keys(progress.answers).length > 0) {
        scrollToSection('quiz');
      } else {
        scrollToSection('story');
      }
    }, 120);
  }, [progress.answers, progress.hasOpened, progress.manifestedDate, progress.quizCompleted, setProgress]);

  const handleSaveAnswer = useCallback(
    (
      questionId: number,
      optionId: QuizOption['id'],
      label: string,
      customText?: string
    ) => {
      setProgress((prev) => ({
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: {
            optionId,
            label,
            ...(customText !== undefined ? { customText } : {}),
          },
        },
      }));
    },
    [setProgress]
  );

  const handleQuizComplete = useCallback((finalAnswers: QuizAnswers) => {
    const activeSessionId = progress.sessionId || createSessionId();

    setProgress((prev) => ({
      ...prev,
      sessionId: activeSessionId,
      answers: finalAnswers,
      quizCompleted: true,
    }));

    if (isSheetSyncEnabled) {
      setSyncStatus('sending');
      void submitToGoogleSheet({
        sessionId: activeSessionId,
        event: 'quiz_completed',
        answers: finalAnswers,
        manifestedDate: progress.manifestedDate,
      }).then((res) => {
        setSyncStatus(res.sent ? 'sent' : 'error');
      });
    }
  }, [progress.manifestedDate, progress.sessionId, setProgress]);

  const handleQuizRetake = useCallback(() => {
    setSyncStatus('idle');
    setProgress((prev) => ({
      ...prev,
      quizCompleted: false,
      answers: {},
    }));
  }, [setProgress]);

  const handleManifestDate = useCallback(() => {
    const activeSessionId = progress.sessionId || createSessionId();

    setProgress((prev) => ({
      ...prev,
      sessionId: activeSessionId,
      manifestedDate: true,
    }));

    if (isSheetSyncEnabled) {
      void submitToGoogleSheet({
        sessionId: activeSessionId,
        event: 'date_manifested',
        answers: progress.answers,
        manifestedDate: true,
      });
    }
  }, [progress.answers, progress.sessionId, setProgress]);

  const handleReplay = useCallback(() => {
    resetProgress();
    setSyncStatus('idle');
    setReplayVersion((v) => v + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resetProgress]);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip">
      <StarryBackground />
      <ScrollProgress visible={progress.hasOpened} />
      <MusicToggle isPlaying={isPlaying} onToggle={toggleMusic} />

      <main className="relative z-10 w-full">
        <WelcomeSection
          hasOpened={progress.hasOpened}
          hasSavedProgress={hasSavedProgress}
          onOpen={handleOpenSurprise}
          onResume={handleResume}
        />

        <AnimatePresence>
          {progress.hasOpened && (
            <motion.div
              key={`journey-${replayVersion}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <StoryTimeline onNext={() => scrollToSection('little-things')} />

              <LittleThingsSection onNext={() => scrollToSection('quiz')} />

              <QuizSection
                key={`quiz-${replayVersion}`}
                answers={progress.answers}
                completed={progress.quizCompleted}
                syncStatus={syncStatus}
                onSaveAnswer={handleSaveAnswer}
                onComplete={handleQuizComplete}
                onRetake={handleQuizRetake}
                onSeeMessage={() => scrollToSection('wishes')}
              />

              <WishesLetter onNext={() => scrollToSection('special-date')} />

              <SpecialDateCard
                manifested={progress.manifestedDate}
                onManifest={handleManifestDate}
                onNext={() => scrollToSection('finale')}
              />

              <FinalSection onReplay={handleReplay} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
