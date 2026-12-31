import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronDown, RotateCcw, Sparkles } from 'lucide-react';
import { SURPRISE_CONFIG, type QuizOption } from '../config/surpriseConfig';
import { fireMiniSparkle } from '../utils/confetti';
import { isSheetSyncEnabled } from '../utils/submitAnswers';

export interface QuizAnswers {
  [questionId: number]: {
    optionId: QuizOption['id'];
    label: string;
    customText?: string;
  };
}

interface QuizSectionProps {
  answers: QuizAnswers;
  completed: boolean;
  syncStatus?: 'idle' | 'sending' | 'sent' | 'error';
  onSaveAnswer: (
    questionId: number,
    optionId: QuizOption['id'],
    label: string,
    customText?: string
  ) => void;
  onComplete: (finalAnswers: QuizAnswers) => void;
  onRetake: () => void;
  onSeeMessage: () => void;
}

const TAG_COLORS = {
  Funny: 'bg-champagne-300/15 text-champagne-200 border-champagne-200/30',
  Genuine: 'bg-lavender-400/15 text-lavender-200 border-lavender-300/30',
  Special: 'bg-blush-400/20 text-blush-100 border-blush-300/35',
} as const;

export function QuizSection({
  answers,
  completed,
  syncStatus = 'idle',
  onSaveAnswer,
  onComplete,
  onRetake,
  onSeeMessage,
}: QuizSectionProps) {
  const questions = SURPRISE_CONFIG.quiz.questions;
  const totalQuestions = questions.length;

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const firstUnanswered = questions.findIndex((q) => !answers[q.id]);
    return firstUnanswered === -1 ? 0 : firstUnanswered;
  });
  const [direction, setDirection] = useState(1);
  const [showSummary, setShowSummary] = useState(false);
  const advanceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const currentQuestion = questions[currentIndex];
  const savedAnswer = answers[currentQuestion.id];
  const [customDraft, setCustomDraft] = useState<string>(
    answers[3]?.customText ?? ''
  );
  const isCustomSelected =
    currentQuestion.id === 3 && savedAnswer?.optionId === 'D';

  const advance = (latestAnswers: QuizAnswers = answers) => {
    if (currentIndex < totalQuestions - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      fireMiniSparkle();
      onComplete(latestAnswers);
    }
  };

  const handleOptionSelect = (option: QuizOption) => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    if (option.allowsCustomText) {
      onSaveAnswer(currentQuestion.id, option.id, option.label, customDraft.trim());
      return;
    }

    const updatedAnswers: QuizAnswers = {
      ...answers,
      [currentQuestion.id]: {
        optionId: option.id,
        label: option.label,
      },
    };

    onSaveAnswer(currentQuestion.id, option.id, option.label);

    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      advance(updatedAnswers);
    }, 320);
  };

  const handleCustomSubmit = () => {
    const option = currentQuestion.options.find((opt) => opt.allowsCustomText);
    if (!option) return;
    const trimmed = customDraft.trim();
    const updatedAnswers: QuizAnswers = {
      ...answers,
      [currentQuestion.id]: {
        optionId: option.id,
        label: option.label,
        customText: trimmed,
      },
    };
    onSaveAnswer(currentQuestion.id, option.id, option.label, trimmed);
    advance(updatedAnswers);
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleRetake = () => {
    setDirection(-1);
    setCurrentIndex(0);
    setCustomDraft('');
    setShowSummary(false);
    onRetake();
  };

  const progressPercent = completed
    ? 100
    : ((currentIndex + (savedAnswer ? 1 : 0)) / totalQuestions) * 100;

  return (
    <section
      id="quiz"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center px-5 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-blush-200/85">
            {SURPRISE_CONFIG.quiz.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold text-lavender-100 sm:text-4xl md:text-5xl">
            {SURPRISE_CONFIG.quiz.heading}
          </h2>
          <p className="mt-3 text-sm text-lavender-200/80 sm:text-base">
            {SURPRISE_CONFIG.quiz.subtitle}
          </p>
        </motion.div>

        {/* Progress indicator */}
        {!completed && (
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-lavender-200/80">
              <span>
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span className="text-champagne-200/90">
                {Math.round(((currentIndex + 1) / totalQuestions) * 100)}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-lavender-400 via-blush-300 to-champagne-200"
                initial={false}
                animate={{ width: `${Math.max(progressPercent, ((currentIndex + 1) / totalQuestions) * 20)}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        )}

        {/* Quiz Card or Completion State */}
        <AnimatePresence mode="wait" custom={direction}>
          {completed ? (
            <motion.div
              key="quiz-completed"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.55, type: 'spring', stiffness: 120 }}
              className="glass-card rounded-3xl p-7 text-center sm:p-9"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-champagne-200/35 bg-gradient-to-br from-champagne-200/25 via-blush-300/25 to-lavender-400/25 shadow-glow-gold">
                <Sparkles className="h-6 w-6 text-champagne-200" />
              </div>

              <p className="text-lg font-medium leading-relaxed text-lavender-100 sm:text-xl">
                {SURPRISE_CONFIG.quiz.completionMessage}
              </p>

              <p className="mt-2.5 text-xs text-lavender-200/65">
                {isSheetSyncEnabled
                  ? syncStatus === 'sending'
                    ? 'Sharing your answers privately with Zaid... ✨'
                    : syncStatus === 'sent'
                      ? 'Shared privately with Zaid 🤍 (also saved on this device)'
                      : 'Saved on this device & shared privately with Zaid 🤍'
                  : 'Saved safely on this device only — no login, no server. ✨'}
              </p>

              <div className="mt-7 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={onSeeMessage}
                  className="btn-magic inline-flex min-h-[50px] w-full max-w-xs items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold sm:text-base"
                >
                  {SURPRISE_CONFIG.quiz.completionButton}
                </button>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowSummary((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-lavender-200/90 transition hover:border-lavender-300/35 hover:text-white"
                  >
                    <span>{showSummary ? 'Hide my answers' : 'Peek at my answers'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showSummary ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-lavender-200/75 transition hover:border-white/25 hover:text-lavender-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Change answers</span>
                  </button>
                </div>
              </div>

              {/* Saved answer recap */}
              <AnimatePresence>
                {showSummary && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-left">
                      {questions.map((q) => {
                        const ans = answers[q.id];
                        return (
                          <div
                            key={q.id}
                            className="rounded-2xl border border-white/10 bg-midnight-950/45 p-3.5"
                          >
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-blush-200/80">
                              Q{q.id} · {q.tag}
                            </p>
                            <p className="mt-1 text-xs text-lavender-200/80">
                              {q.question}
                            </p>
                            <p className="mt-1.5 text-sm font-medium text-champagne-100">
                              {ans
                                ? `${ans.optionId}. ${ans.label}`
                                : 'Not answered yet'}
                            </p>
                            {ans?.customText && (
                              <p className="mt-1 rounded-xl bg-white/5 px-3 py-1.5 font-handwriting text-lg text-blush-100">
                                “{ans.customText}”
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key={currentQuestion.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    TAG_COLORS[currentQuestion.tag]
                  }`}
                >
                  {currentQuestion.tag}
                </span>
                {currentIndex > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-lavender-200/75 transition hover:bg-white/10 hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                )}
              </div>

              <h3 className="font-display text-2xl font-semibold leading-snug text-lavender-100 sm:text-[1.7rem]">
                {currentQuestion.question}
              </h3>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((option) => {
                  const selected = savedAnswer?.optionId === option.id;
                  return (
                    <motion.button
                      key={option.id}
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      onClick={() => handleOptionSelect(option)}
                      aria-pressed={selected}
                      className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition sm:text-[15px] ${
                        selected
                          ? 'border-champagne-200/60 bg-gradient-to-r from-blush-400/25 via-lavender-400/25 to-champagne-300/20 text-white shadow-glow'
                          : 'border-white/15 bg-white/[0.04] text-lavender-100/90 hover:border-blush-300/35 hover:bg-white/[0.09]'
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            selected
                              ? 'bg-champagne-200 text-midnight-950'
                              : 'bg-white/10 text-lavender-200'
                          }`}
                        >
                          {option.id}
                        </span>
                        <span className="leading-snug">{option.label}</span>
                      </span>
                      {selected && (
                        <Check className="h-4 w-4 shrink-0 text-champagne-200" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Custom response box for Q3 option D */}
              <AnimatePresence>
                {isCustomSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 18 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <label
                      htmlFor="q3-custom-answer"
                      className="mb-2 block text-xs font-medium text-champagne-100/90"
                    >
                      Write your own 2027 goal (optional):
                    </label>
                    <textarea
                      id="q3-custom-answer"
                      rows={3}
                      maxLength={220}
                      value={customDraft}
                      onChange={(e) => {
                        const next = e.target.value;
                        setCustomDraft(next);
                        onSaveAnswer(
                          currentQuestion.id,
                          'D',
                          'Something completely different.',
                          next
                        );
                      }}
                      placeholder={
                        'customPlaceholder' in currentQuestion
                          ? currentQuestion.customPlaceholder
                          : 'Share your goal...'
                      }
                      className="w-full resize-none rounded-2xl border border-champagne-200/35 bg-midnight-950/65 px-4 py-3 text-sm text-lavender-100 placeholder:text-lavender-300/45 focus:border-champagne-200 focus:outline-none focus:ring-2 focus:ring-champagne-200/25"
                    />
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="text-[11px] text-lavender-200/55">
                        {customDraft.length}/220
                      </span>
                      <button
                        type="button"
                        onClick={handleCustomSubmit}
                        className="btn-magic inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold sm:text-sm"
                      >
                        <span>Save & Continue</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Subtle forward arrow if user navigated back to an already answered non-custom question */}
              {savedAnswer && !isCustomSelected && (
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => advance()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-lavender-100 transition hover:bg-white/10"
                  >
                    <span>
                      {currentIndex === totalQuestions - 1 ? 'Finish' : 'Next question'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-champagne-200" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
