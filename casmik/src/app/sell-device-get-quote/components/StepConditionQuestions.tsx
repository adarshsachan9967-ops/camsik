'use client';
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, TrendingUp, TrendingDown, Flame } from 'lucide-react';
import type { SellState } from './SellDeviceWorkflow';

// Default fallback condition questions
const defaultQuestions = [
  {
    id: 'q-power',
    question: 'Does the device turn on?',
    subtext: 'Press the power button to check if the device powers on normally.',
    options: [
      { id: 'q-power-yes', label: 'Yes, turns on', desc: 'Device powers on and works normally', adjustment: 0, icon: '✅', illustration: '📱', bulletPoints: ['Powers on normally', 'Reaches home screen'] },
      { id: 'q-power-no', label: 'No, does not turn on', desc: 'Device is completely dead or stuck', adjustment: -20000, icon: '❌', illustration: '📵', bulletPoints: ['Device is dead', 'Does not boot'] },
    ],
  },
  {
    id: 'q-display',
    question: 'How is your display?',
    subtext: 'Check for cracks, scratches, dead pixels or discolouration.',
    options: [
      { id: 'q-display-perfect', label: 'Perfect', desc: 'No scratches, no marks at all', adjustment: 0, icon: '✨', illustration: '🖥️', bulletPoints: ['No scratches visible', 'No dead pixels', 'Perfect display quality'] },
      { id: 'q-display-good', label: 'Good', desc: 'Minor hairline scratches, not visible during use', adjustment: -1500, icon: '👍', illustration: '📱', bulletPoints: ['Minor hairline scratches', 'Not visible during use', 'Display fully functional'] },
      { id: 'q-display-damaged', label: 'Damaged', desc: 'Visible scratches or minor crack on screen', adjustment: -5000, icon: '⚠️', illustration: '📱', bulletPoints: ['Visible scratches', 'Minor crack present', 'Display still functional'] },
      { id: 'q-display-broken', label: 'Broken', desc: 'Screen cracked or not displaying properly', adjustment: -12000, icon: '💔', illustration: '📵', bulletPoints: ['Screen cracked badly', 'Display issues present', 'Touch may not work'] },
    ],
  },
  {
    id: 'q-body',
    question: 'How is the body condition?',
    subtext: 'Dents, deep scratches, loose frame, heavy wear.',
    options: [
      { id: 'q-body-likenew', label: 'Like New', desc: 'No scratches, dents or marks on body', adjustment: 1000, icon: '✨', illustration: '📱', bulletPoints: ['No scratches on body', 'No dents or marks', 'Looks brand new'] },
      { id: 'q-body-good', label: 'Good', desc: 'Minor scratches, not easily visible', adjustment: 0, icon: '👍', illustration: '📱', bulletPoints: ['Minor scratches only', 'No dents', 'Normal wear and tear'] },
      { id: 'q-body-average', label: 'Average', desc: 'Visible scratches on body, minor dents possible', adjustment: -2000, icon: '😐', illustration: '📱', bulletPoints: ['Visible scratches on body', 'Minor dents possible', 'Signs of normal wear and tear'] },
      { id: 'q-body-below', label: 'Below Average', desc: 'Deep scratches, multiple dents or cracks', adjustment: -6000, icon: '😟', illustration: '📵', bulletPoints: ['Deep scratches present', 'Multiple dents or cracks', 'Heavy wear and tear'] },
    ],
  },
  {
    id: 'q-battery',
    question: 'Is the battery health above 90%?',
    subtext: 'Check Settings → Battery → Battery Health on iPhone.',
    options: [
      { id: 'q-battery-yes', label: 'Yes, above 90%', desc: 'Battery is in great health', adjustment: 2000, icon: '🔋', illustration: '🔋', bulletPoints: ['Battery health > 90%', 'Long battery life', 'No degradation'] },
      { id: 'q-battery-80', label: '80% – 90%', desc: 'Battery is decent', adjustment: 0, icon: '🔋', illustration: '🔋', bulletPoints: ['Battery health 80-90%', 'Decent battery life', 'Slight degradation'] },
      { id: 'q-battery-below', label: 'Below 80%', desc: 'Battery needs replacement soon', adjustment: -3000, icon: '⚠️', illustration: '🪫', bulletPoints: ['Battery health < 80%', 'Needs replacement soon', 'Reduced battery life'] },
      { id: 'q-battery-unknown', label: "Don\'t Know", desc: "I haven\'t checked", adjustment: -500, icon: '❓', illustration: '❓', bulletPoints: ["Haven\'t checked battery health", 'Will be verified during inspection'] },
    ],
  },
  {
    id: 'q-functional',
    question: 'Is the device fully functional?',
    subtext: 'Check Face ID, cameras, speakers, microphone and charging.',
    options: [
      { id: 'q-func-yes', label: 'Everything Works', desc: 'All features working perfectly', adjustment: 0, icon: '✅', illustration: '✅', bulletPoints: ['All features functional', 'Camera works', 'Face ID / fingerprint works', 'Speakers & mic work'] },
      { id: 'q-func-minor', label: 'Minor Issue', desc: 'One feature not working (e.g. Face ID)', adjustment: -3500, icon: '⚠️', illustration: '⚠️', bulletPoints: ['One feature not working', 'Rest of device functional', 'Repairable issue'] },
      { id: 'q-func-major', label: 'Major Issue', desc: 'Multiple features not working', adjustment: -8000, icon: '❌', illustration: '❌', bulletPoints: ['Multiple features broken', 'Significant repair needed', 'Reduced functionality'] },
    ],
  },
  {
    id: 'q-water',
    question: 'Has the device had water damage?',
    subtext: 'Check if the device has ever been submerged or heavily wet.',
    options: [
      { id: 'q-water-no', label: 'No Water Damage', desc: 'Device has never been water damaged', adjustment: 0, icon: '✅', illustration: '✅', bulletPoints: ['No water exposure', 'No corrosion', 'All ports clean'] },
      { id: 'q-water-yes', label: 'Yes, Water Damage', desc: 'Device was exposed to water', adjustment: -15000, icon: '💧', illustration: '💧', bulletPoints: ['Water damage present', 'Possible corrosion', 'May have internal damage'] },
    ],
  },
  {
    id: 'q-charger',
    question: 'Do you have the original charger?',
    subtext: 'Original Apple/Samsung/OEM charger that came with the device.',
    options: [
      { id: 'q-charger-yes', label: 'Yes, Original Charger', desc: 'Original charger included', adjustment: 500, icon: '🔌', illustration: '🔌', bulletPoints: ['Original charger included', 'Genuine OEM accessory'] },
      { id: 'q-charger-no', label: 'No Charger', desc: 'Charger not available', adjustment: 0, icon: '❌', illustration: '❌', bulletPoints: ['No charger available', 'Common situation'] },
    ],
  },
  {
    id: 'q-box',
    question: 'Do you have the original box?',
    subtext: 'Original retail box the device came in.',
    options: [
      { id: 'q-box-yes', label: 'Yes, Original Box', desc: 'Box and accessories included', adjustment: 300, icon: '📦', illustration: '📦', bulletPoints: ['Original box available', 'Complete packaging'] },
      { id: 'q-box-no', label: 'No Box', desc: 'Box not available', adjustment: 0, icon: '❌', illustration: '❌', bulletPoints: ['No original box', 'Very common'] },
    ],
  },
];

interface Props {
  sellState: SellState;
  onUpdate: (updates: Partial<SellState>) => void;
  onNext: () => void;
  onBack: () => void;
  onSelectModel?: () => void;
}

export default function StepConditionQuestions({ sellState, onUpdate, onNext, onBack, onSelectModel }: Props) {
  const [questionsList, setQuestionsList] = useState(defaultQuestions);
  const [activeQ, setActiveQ] = useState(0);
  const [priceAnimation, setPriceAnimation] = useState<'up' | 'down' | null>(null);
  const [lastDelta, setLastDelta] = useState<number>(0);
  const prevPrice = useRef(sellState.currentPrice);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function loadCategoryQuestions() {
      if (!sellState.category) return;
      try {
        const res = await fetch(`/api/questions?categoryId=${encodeURIComponent(sellState.category)}`);
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.questions) && data.questions.length > 0) {
          const mapped = data.questions.map((q: any) => ({
            id: q.id,
            question: q.question,
            subtext: q.subtext || '',
            options: (q.options || []).map((o: any) => ({
              id: o.id,
              label: o.label,
              desc: o.sublabel || o.desc || '',
              adjustment: typeof o.adj === 'number' ? o.adj : (o.adjustment || 0),
              icon: o.icon || '✓',
              illustration: o.illustration || (sellState.category === 'cat-dslr' ? '📷' : sellState.category === 'cat-laptop' ? '💻' : sellState.category === 'cat-lens' ? '🔍' : '📱'),
              bulletPoints: o.bulletPoints || [o.sublabel || o.desc || o.label],
            })),
          }));
          setQuestionsList(mapped);
          setActiveQ(0);
        }
      } catch (err) {
        console.warn('Failed to load dynamic questions on web:', err);
      }
    }
    loadCategoryQuestions();
    return () => { isMounted = false; };
  }, [sellState.category]);

  const handleAnswer = (qId: string, optId: string, adjustment: number) => {
    const newAnswers = { ...sellState.answers, [qId]: optId };
    let newPrice = sellState.basePrice;
    const newAdjustments: SellState['adjustments'] = [];

    questionsList.forEach(q => {
      const answeredOptId = q.id === qId ? optId : newAnswers[q.id];
      if (!answeredOptId) return;
      const opt = q.options.find(o => o.id === answeredOptId);
      if (opt && opt.adjustment !== 0) {
        newPrice += opt.adjustment;
        newAdjustments.push({
          label: q.question.replace('?', '').slice(0, 30),
          amount: opt.adjustment,
          reason: opt.label,
        });
      }
    });

    const delta = newPrice - prevPrice.current;
    setLastDelta(delta);
    setPriceAnimation(delta > 0 ? 'up' : delta < 0 ? 'down' : null);
    setTimeout(() => setPriceAnimation(null), 800);
    prevPrice.current = newPrice;

    onUpdate({ answers: newAnswers, currentPrice: Math.max(newPrice, 5000), adjustments: newAdjustments });

    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => {
      if (activeQ < questionsList.length - 1) {
        setActiveQ(q => q + 1);
      } else {
        onNext();
      }
    }, 300);
  };

  const answeredCount = Object.keys(sellState.answers).length;
  const progress = Math.round((answeredCount / questionsList.length) * 100);
  const currentQuestion = questionsList[activeQ];

  return (
    <div className="space-y-3 fade-in">
      {/* Compact Combined Value & Progress Header */}
      <div className={`bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-2xl p-3.5 sm:p-4 shadow-md relative overflow-hidden ${priceAnimation ? 'price-pulse' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                <Flame size={12} className="text-amber-300" />
                <span>Estimated Value</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-2xl sm:text-3xl font-black font-tabular transition-all duration-300 ${
                  priceAnimation === 'up' ? 'text-amber-200 scale-105' : priceAnimation === 'down' ? 'text-red-200 scale-105' : 'text-white'
                }`}>
                  ₹{sellState.currentPrice.toLocaleString('en-IN')}
                </span>
                {lastDelta !== 0 && priceAnimation && (
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold fade-in ${
                    lastDelta > 0 ? 'bg-white/20 text-amber-200' : 'bg-red-500/30 text-red-100'
                  }`}>
                    {lastDelta > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {lastDelta > 0 ? '+' : ''}₹{Math.abs(lastDelta).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              {sellState.lenses && sellState.lenses.length > 0 && (
                <p className="text-[11px] text-emerald-100 font-medium mt-0.5">
                  🔍 Includes {sellState.lenses.length} Lens (+ ₹ * * * *)
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-1 min-w-[140px]">
            <div className="flex items-center gap-2 text-xs font-bold text-white/95">
              <span>{answeredCount}/{questionsList.length} Answered</span>
              <span className="text-amber-300 font-black">{progress}%</span>
            </div>
            <div className="w-36 sm:w-44 h-2 bg-black/25 rounded-full overflow-hidden border border-white/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 via-emerald-200 to-white transition-all duration-300 ease-out"
                style={{ width: `${Math.max(progress, 5)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Single-Viewport Question & Answer Card */}
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        {/* Card Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-4 pb-3 border-b border-border/60 bg-slate-50/50">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft size={15} /> Back to Model
          </button>

          {/* Compact Question Step Pills */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {questionsList.map((q, i) => {
              const answered = !!sellState.answers[q.id];
              return (
                <button
                  key={`qtab-${q.id}`}
                  type="button"
                  onClick={() => setActiveQ(i)}
                  className={`flex-shrink-0 w-6 h-6 rounded-md text-[11px] font-bold transition-all ${
                    i === activeQ
                      ? 'bg-primary text-white shadow-sm'
                      : answered
                        ? 'bg-primary-100 text-primary'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {answered && i !== activeQ ? '✓' : i + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Question Body — Fixed min-height so next question appears in exact same space */}
        {currentQuestion && (
          <div key={`q-${currentQuestion.id}`} className="p-5 flex flex-col justify-between min-h-[290px] fade-in">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Question {activeQ + 1} of {questionsList.length}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug">
                {currentQuestion.question}
              </h3>
              {currentQuestion.subtext && (
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 mb-4">
                  {currentQuestion.subtext}
                </p>
              )}

              {/* Compact 2-Column Answer Grid — fits without scrolling */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                {currentQuestion.options.map((opt: any) => {
                  const selected = sellState.answers[currentQuestion.id] === opt.id;
                  return (
                    <button
                      key={`opt-${opt.id}`}
                      type="button"
                      onClick={() => handleAnswer(currentQuestion.id, opt.id, opt.adjustment)}
                      className={`relative flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all duration-150 btn-press group cursor-pointer ${
                        selected
                          ? 'border-primary bg-primary-50/80 shadow-green ring-2 ring-primary/20'
                          : 'border-border bg-white hover:border-primary/50 hover:bg-primary-50/20'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-all ${
                        selected ? 'bg-primary/15' : 'bg-gray-50 group-hover:bg-primary/5'
                      }`}>
                        {opt.illustration}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className={`text-sm font-bold leading-tight truncate ${selected ? 'text-primary' : 'text-foreground'}`}>
                            {opt.label}
                          </p>
                          {opt.adjustment !== 0 && (
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full flex-shrink-0 ${
                              opt.adjustment > 0 ? 'bg-primary-100 text-primary' : 'bg-amber-50 text-amber-700'
                            }`}>
                              {opt.adjustment > 0 ? '+ * * *' : '- * * *'}
                            </span>
                          )}
                        </div>
                        {opt.desc && (
                          <p className="text-xs text-muted-foreground leading-snug mt-0.5 line-clamp-2">
                            {opt.desc}
                          </p>
                        )}
                      </div>

                      {selected && (
                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-[11px] font-bold leading-none">✓</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Navigation Footer */}
            <div className="flex items-center justify-between mt-5 pt-3.5 border-t border-border/60">
              <button
                type="button"
                onClick={() => setActiveQ(q => Math.max(q - 1, 0))}
                disabled={activeQ === 0}
                className="flex items-center gap-1 px-3.5 py-2 rounded-xl border border-border text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={14} /> Previous
              </button>

              <div className="flex items-center gap-2">
                {activeQ < questionsList.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveQ(q => q + 1)}
                    className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
                  >
                    Skip →
                  </button>
                ) : null}
                {(answeredCount >= 1 || activeQ === questionsList.length - 1) && (
                  <button
                    type="button"
                    onClick={onNext}
                    className="flex items-center gap-1.5 px-4 py-2 gradient-green text-white rounded-xl font-bold text-xs sm:text-sm shadow-green btn-press"
                  >
                    Get Final Quote →
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}