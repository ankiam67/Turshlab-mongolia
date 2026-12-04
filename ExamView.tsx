import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { REVISION_QUESTIONS } from '../data/examQuestions';
import { UI_TEXT } from '../i18n/translations';
import { ExamAttempt, ExamQuestion, ExamTopic, Lang } from '../types/lab';

interface ExamViewProps {
  lang: Lang;
  onGoToLabs: () => void;
  onGoToEquipment: () => void;
}

const ATTEMPTS_STORAGE_KEY = 'benchwork_exam_attempts_v1';

const TOPIC_OPTIONS: Array<'all' | ExamTopic> = [
  'all',
  'equipment',
  'chemistry',
  'biology',
  'physics',
];

const LENGTH_OPTIONS = [5, 10, 'all'] as const;

export const ExamView: React.FC<ExamViewProps> = ({
  lang,
  onGoToLabs,
  onGoToEquipment,
}) => {
  const t = UI_TEXT[lang].exam;

  const [selectedTopic, setSelectedTopic] = useState<'all' | ExamTopic>('all');
  const [selectedLength, setSelectedLength] = useState<5 | 10 | 'all'>(10);

  const [activeQuestions, setActiveQuestions] = useState<ExamQuestion[]>(() =>
    REVISION_QUESTIONS.slice(0, 10)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);

  const [attempts, setAttempts] = useState<ExamAttempt[]>(() => {
    try {
      const raw = window.localStorage.getItem(ATTEMPTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(ATTEMPTS_STORAGE_KEY, JSON.stringify(attempts));
    } catch {
      // Ignore storage write errors
    }
  }, [attempts]);

  const startExam = (
    topic: 'all' | ExamTopic = selectedTopic,
    length: 5 | 10 | 'all' = selectedLength
  ) => {
    const pool =
      topic === 'all'
        ? REVISION_QUESTIONS
        : REVISION_QUESTIONS.filter((q) => q.topic === topic);
    const chosen = length === 'all' ? pool : pool.slice(0, length);

    setActiveQuestions(chosen);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedIds({});
    setIsFinished(false);
  };

  const handleTopicChange = (topic: 'all' | ExamTopic) => {
    setSelectedTopic(topic);
    startExam(topic, selectedLength);
  };

  const handleLengthChange = (length: 5 | 10 | 'all') => {
    setSelectedLength(length);
    startExam(selectedTopic, length);
  };

  const currentQuestion = activeQuestions[currentIdx] ?? activeQuestions[0];

  const answeredCount = useMemo(
    () =>
      activeQuestions.filter((q) => typeof answers[q.id] === 'number').length,
    [activeQuestions, answers]
  );

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (isFinished || checkedIds[questionId]) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleCheckAnswer = (questionId: string) => {
    if (typeof answers[questionId] !== 'number') return;
    setCheckedIds((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleFinishExam = () => {
    const score = activeQuestions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const total = activeQuestions.length;

    const newAttempt: ExamAttempt = {
      id: `${Date.now()}`,
      dateIso: new Date().toISOString(),
      topic: selectedTopic,
      score,
      total,
    };

    setAttempts((prev) => [newAttempt, ...prev].slice(0, 8));
    setIsFinished(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resultsSummary = useMemo(() => {
    const total = activeQuestions.length;
    const score = activeQuestions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;

    const byTopic: Partial<Record<ExamTopic, { correct: number; total: number }>> =
      {};
    for (const q of activeQuestions) {
      const prev = byTopic[q.topic] ?? { correct: 0, total: 0 };
      byTopic[q.topic] = {
        correct: prev.correct + (answers[q.id] === q.correctIndex ? 1 : 0),
        total: prev.total + 1,
      };
    }

    return { score, total, pct, byTopic };
  }, [activeQuestions, answers]);

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-8">
      {/* Header & Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {t.title}
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => startExam(selectedTopic, selectedLength)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-blue-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 self-start cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            {isFinished ? t.retakeExam : t.startExam}
          </button>
        </div>

        {/* Topic & Length Selectors */}
        <div className="pt-4 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500">{t.topicLabel}</p>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              {TOPIC_OPTIONS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleTopicChange(topic)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedTopic === topic
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.topics[topic]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500">{t.lengthLabel}</p>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              {LENGTH_OPTIONS.map((len) => (
                <button
                  key={String(len)}
                  type="button"
                  onClick={() => handleLengthChange(len)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    selectedLength === len
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {len === 'all' ? t.allQuestionsOption : len}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Column: Question or Results */}
        <section className="lg:col-span-8 space-y-5">
          {!isFinished && currentQuestion ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              {/* Progress Bar & Question Stepper */}
              <div className="space-y-3 border-b border-slate-100 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-sky-700">
                    {t.topics[currentQuestion.topic]}
                  </span>
                  <span className="font-mono tabular-nums">
                    {t.questionProgress(currentIdx + 1, activeQuestions.length)} ·{' '}
                    {t.answeredCount(answeredCount, activeQuestions.length)}
                  </span>
                </div>

                {/* Compact Numbered Navigator */}
                <div className="flex flex-wrap gap-1.5">
                  {activeQuestions.map((q, idx) => {
                    const isCurr = idx === currentIdx;
                    const chosen = answers[q.id];
                    const isChecked = Boolean(checkedIds[q.id]);
                    const isRight = isChecked && chosen === q.correctIndex;
                    const isWrong = isChecked && chosen !== q.correctIndex;

                    let btnStyle =
                      'bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200';
                    if (isRight) {
                      btnStyle =
                        'bg-emerald-50 text-emerald-800 border-emerald-300';
                    } else if (isWrong) {
                      btnStyle = 'bg-rose-50 text-rose-800 border-rose-300';
                    } else if (typeof chosen === 'number') {
                      btnStyle = 'bg-blue-50 text-blue-800 border-blue-200';
                    }

                    if (isCurr) {
                      btnStyle = `${btnStyle} ring-2 ring-blue-600`;
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`w-8 h-8 rounded-md border text-xs font-mono font-semibold tabular-nums transition-colors cursor-pointer ${btnStyle}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Equipment Real-Life Photograph */}
              {currentQuestion.imagePath && (
                <div className="bg-slate-100 border border-slate-200 rounded-lg overflow-hidden max-w-md">
                  <img
                    src={currentQuestion.imagePath}
                    alt={t.topics[currentQuestion.topic]}
                    className="w-full h-56 object-cover"
                  />
                </div>
              )}

              {/* Question Prompt */}
              <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                {currentQuestion[lang].prompt}
              </h2>

              {/* Multiple-Choice Options */}
              <div className="space-y-2.5">
                {currentQuestion[lang].options.map((optText, optIdx) => {
                  const chosen = answers[currentQuestion.id];
                  const isSelected = chosen === optIdx;
                  const isChecked = Boolean(checkedIds[currentQuestion.id]);
                  const isCorrectOpt = optIdx === currentQuestion.correctIndex;

                  let cardClass =
                    'bg-white border-slate-200 hover:border-slate-300 text-slate-800';
                  if (isChecked) {
                    if (isCorrectOpt) {
                      cardClass =
                        'bg-emerald-50 border-emerald-400 text-emerald-950';
                    } else if (isSelected && !isCorrectOpt) {
                      cardClass = 'bg-rose-50 border-rose-400 text-rose-950';
                    } else {
                      cardClass = 'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  } else if (isSelected) {
                    cardClass = 'bg-blue-50 border-blue-500 text-slate-900';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isChecked}
                      onClick={() =>
                        handleSelectOption(currentQuestion.id, optIdx)
                      }
                      className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 flex items-start gap-3.5 ${cardClass} ${
                        isChecked ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-md text-xs font-mono font-bold flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {optionLetters[optIdx]}
                      </span>
                      <span className="text-sm leading-relaxed flex-1 pt-0.5">
                        {optText}
                      </span>
                      {isChecked && isCorrectOpt && (
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      {isChecked && isSelected && !isCorrectOpt && (
                        <XCircle
                          className="w-5 h-5 text-rose-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Checked Feedback + Explanation */}
              {checkedIds[currentQuestion.id] && (
                <div
                  className={`rounded-xl border p-4 space-y-1.5 ${
                    answers[currentQuestion.id] === currentQuestion.correctIndex
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-rose-50/70 border-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {answers[currentQuestion.id] ===
                    currentQuestion.correctIndex ? (
                      <>
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-900">
                          {t.correctLabel}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle
                          className="w-4 h-4 text-rose-700"
                          aria-hidden="true"
                        />
                        <span className="text-rose-900">
                          {t.incorrectLabel}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-900">
                      {t.explanationLabel}:{' '}
                    </span>
                    {currentQuestion[lang].explanation}
                  </p>
                </div>
              )}

              {/* Navigation & Submit Controls */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.prevQuestion}
                  </button>

                  {currentIdx < activeQuestions.length - 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((i) =>
                          Math.min(activeQuestions.length - 1, i + 1)
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      {t.nextQuestion}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!checkedIds[currentQuestion.id] && (
                    <button
                      type="button"
                      disabled={typeof answers[currentQuestion.id] !== 'number'}
                      onClick={() => handleCheckAnswer(currentQuestion.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.checkAnswer}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleFinishExam}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.finishExam}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Graded Results & Full Explanation Review */
            <div className="space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>{t.resultsTitle}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                      {t.scoreSummary(
                        resultsSummary.score,
                        resultsSummary.total,
                        resultsSummary.pct
                      )}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => startExam(selectedTopic, selectedLength)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer self-start"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    {t.retakeExam}
                  </button>
                </div>

                {/* Topic Score Breakdown */}
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {t.reviewHeading}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(
                      Object.entries(resultsSummary.byTopic) as Array<
                        [ExamTopic, { correct: number; total: number }]
                      >
                    ).map(([topicKey, stats]) => {
                      const pct = Math.round(
                        (stats.correct / stats.total) * 100
                      );
                      return (
                        <div
                          key={topicKey}
                          className="border border-slate-200 rounded-lg p-3.5 flex items-center justify-between gap-3"
                        >
                          <span className="text-sm font-medium text-slate-800">
                            {t.topics[topicKey]}
                          </span>
                          <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                            {stats.correct}/{stats.total} ({pct}%)
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onGoToEquipment}
                    className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.openEquipmentToReview}
                  </button>
                  <button
                    type="button"
                    onClick={onGoToLabs}
                    className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.openLabToReview}
                  </button>
                </div>
              </div>

              {/* Question-by-question Review */}
              <div className="space-y-4">
                {activeQuestions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <article
                      key={q.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-500 font-mono">
                          #{idx + 1} · {t.topics[q.topic]}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                          )}
                          {isCorrect ? t.correctLabel : t.incorrectLabel}
                        </span>
                      </div>

                      {q.imagePath && (
                        <img
                          src={q.imagePath}
                          alt={t.topics[q.topic]}
                          className="w-44 h-32 object-cover rounded-lg border border-slate-200 bg-slate-100"
                        />
                      )}

                      <h3 className="font-display text-base font-semibold text-slate-900">
                        {q[lang].prompt}
                      </h3>

                      <div className="space-y-1.5 text-xs">
                        {q[lang].options.map((opt, optIdx) => {
                          const isRight = optIdx === q.correctIndex;
                          const isUserPick = optIdx === chosen;
                          return (
                            <div
                              key={optIdx}
                              className={`px-3 py-2 rounded-lg border flex items-center justify-between gap-2 ${
                                isRight
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium'
                                  : isUserPick
                                    ? 'bg-rose-50 border-rose-300 text-rose-950'
                                    : 'bg-slate-50 border-slate-200 text-slate-600'
                              }`}
                            >
                              <span>
                                {optionLetters[optIdx]}. {opt}
                              </span>
                              {isRight && (
                                <CheckCircle2
                                  className="w-4 h-4 text-emerald-700 shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              {isUserPick && !isRight && (
                                <XCircle
                                  className="w-4 h-4 text-rose-700 shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-lg p-3 leading-relaxed">
                        <span className="font-semibold text-slate-900">
                          {t.explanationLabel}:{' '}
                        </span>
                        {q[lang].explanation}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Right Sidebar: Recent Attempts & Quick Links */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.pastAttempts}
            </h2>

            {attempts.length === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                {t.noAttempts}
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {attempts.map((att) => {
                  const pct = Math.round((att.score / att.total) * 100);
                  const dateLabel = new Date(att.dateIso).toLocaleDateString(
                    lang === 'mn' ? 'mn-MN' : 'en-US',
                    { month: 'short', day: 'numeric' }
                  );
                  return (
                    <li
                      key={att.id}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-medium text-slate-800">
                          {t.topics[att.topic]}
                        </p>
                        <p className="text-slate-400 mt-0.5">{dateLabel}</p>
                      </div>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {att.score}/{att.total} ({pct}%)
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={onGoToEquipment}
                className="w-full px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors text-left flex items-center justify-between cursor-pointer"
              >
                <span>{t.openEquipmentToReview}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onGoToLabs}
                className="w-full px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors text-left flex items-center justify-between cursor-pointer"
              >
                <span>{t.openLabToReview}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
