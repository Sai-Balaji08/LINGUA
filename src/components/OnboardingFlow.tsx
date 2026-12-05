"use client";

import { ArrowLeft, ArrowRight, Check, Clock, Compass, LogOut, Sparkles, Square, Volume2 } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLearner } from "@/components/LearnerProvider";
import {
  defaultTargetFor,
  getTargetOptions,
  LANGUAGES,
  languageNameIn,
  SUPPORTED_LANGUAGES,
  type LangCode,
} from "@/lib/i18n/languages";
import {
  DAILY_MINUTE_OPTIONS,
  LEARNING_LEVEL_OPTIONS,
  type DailyMinutes,
  type LearningLevel,
} from "@/lib/i18n/onboarding-translations";
import { formatText } from "@/lib/i18n/translations";

const TOTAL_STEPS = 4;

export function OnboardingFlow() {
  const {
    hasChosenNative,
    nativeLang,
    targetLang,
    dailyMinutes: savedMinutes,
    learningLevel: savedLevel,
    ui,
    onboardingUi,
    speakingKey,
    speechSupported,
    toggleSpeak,
    stopSpeech,
    selectNativeLang,
    selectTargetLang,
    finishOnboarding,
    logout,
  } = useLearner();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [chosenNative, setChosenNative] = useState<LangCode | null>(hasChosenNative ? nativeLang : null);
  const [chosenTarget, setChosenTarget] = useState<LangCode>(targetLang);
  const [chosenMinutes, setChosenMinutes] = useState<DailyMinutes>(savedMinutes);
  const [chosenLevel, setChosenLevel] = useState<LearningLevel>(savedLevel);

  const activeNative: LangCode = chosenNative ?? nativeLang;
  const nativeMeta = LANGUAGES[activeNative];
  const targetOptions = getTargetOptions(activeNative);

  function pickNative(code: LangCode) {
    setChosenNative(code);
    selectNativeLang(code);
    const nextT = chosenTarget === code ? defaultTargetFor(code) : chosenTarget;
    setChosenTarget(nextT);
    selectTargetLang(nextT);
  }

  function pickTarget(code: LangCode) {
    setChosenTarget(code);
    selectTargetLang(code);
  }

  function goNext() {
    stopSpeech();
    if (step === 1) {
      const n = chosenNative ?? "en";
      if (!chosenNative) pickNative(n);
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else {
      finishOnboarding({
        nativeLang: chosenNative ?? activeNative,
        targetLang: chosenTarget === activeNative ? defaultTargetFor(activeNative) : chosenTarget,
        dailyMinutes: chosenMinutes,
        learningLevel: chosenLevel,
      });
    }
  }

  function goBack() {
    stopSpeech();
    if (step > 1) setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
  }

  const stepQuestion =
    step === 1
      ? ui.askNativeTitle
      : step === 2
        ? ui.askTargetTitle
        : step === 3
          ? onboardingUi.askDailyTimeTitle
          : onboardingUi.askLevelTitle;

  const progressPct = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      {/* Minimal Setup Header */}
      <header className="border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo href="/" />

          <div className="flex flex-1 items-center gap-3 max-w-xs">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-sunk">
              <div
                className="h-full rounded-full bg-cobalt transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="shrink-0 text-xs font-bold text-mute tabular-nums">
              {formatText(onboardingUi.stepCounter, { step, total: TOTAL_STEPS })}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => void logout()}
              className="btn-ghost whitespace-nowrap !px-3 !py-1.5 text-xs"
            >
              <LogOut size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{ui.signOut}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Focused Single-Question Card */}
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
        <div className="card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {stepQuestion}
            </h1>

            {speechSupported && (
              <button
                type="button"
                onClick={() => toggleSpeak(`ob-step-${step}`, stepQuestion, nativeMeta.speechLocale)}
                className="btn-ghost shrink-0 whitespace-nowrap !px-3 !py-1.5 text-xs"
              >
                {speakingKey === `ob-step-${step}` ? (
                  <>
                    <Square size={13} aria-hidden="true" />
                    <span>{ui.stopReading}</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={14} className="text-cobalt" aria-hidden="true" />
                    <span>{ui.listenInNative}</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Step 1: Native Language (translates entire page immediately on click) */}
          {step === 1 && (
            <div
              role="radiogroup"
              aria-label={ui.askNativeTitle}
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              {SUPPORTED_LANGUAGES.map((code) => {
                const meta = LANGUAGES[code];
                const selected = chosenNative === code;
                return (
                  <button
                    key={code}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    data-native-lang={code}
                    onClick={() => pickNative(code)}
                    className={`flex flex-col items-start rounded-2xl border-2 px-4 py-4 text-left transition ${
                      selected
                        ? "border-cobalt bg-cobalt-soft/70"
                        : "border-line bg-surface hover:border-cobalt/60 hover:bg-sunk/60"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-script text-2xl font-extrabold text-cobalt">{meta.sampleChar}</span>
                      {selected && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cobalt text-white">
                          <Check size={12} aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <span className="mt-2.5 font-script text-base font-bold text-ink">{meta.nativeName}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Step 2: Target Language */}
          {step === 2 && (
            <div
              role="radiogroup"
              aria-label={ui.askTargetTitle}
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              {targetOptions.map((meta) => {
                const selected = chosenTarget === meta.code;
                const localizedName = languageNameIn(meta.code, activeNative);
                return (
                  <button
                    key={meta.code}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    data-target-lang={meta.code}
                    onClick={() => pickTarget(meta.code)}
                    className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-4 text-left transition ${
                      selected
                        ? "border-cobalt bg-cobalt text-white"
                        : "border-line bg-surface text-ink hover:border-cobalt/60 hover:bg-sunk/60"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-script text-base font-bold">{localizedName}</p>
                      <p className={`truncate text-xs ${selected ? "text-white/80" : "text-mute"}`}>
                        {meta.nativeName}
                      </p>
                    </div>
                    {selected && <Check size={17} className="shrink-0 text-white" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* Step 3: Daily Time Goal */}
          {step === 3 && (
            <div
              role="radiogroup"
              aria-label={onboardingUi.askDailyTimeTitle}
              className="mt-6 grid grid-cols-2 gap-3"
            >
              {DAILY_MINUTE_OPTIONS.map((mins) => {
                const selected = chosenMinutes === mins;
                const info = onboardingUi.timeLabels[mins];
                return (
                  <button
                    key={mins}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    data-daily-minutes={mins}
                    onClick={() => setChosenMinutes(mins)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-4 text-left transition ${
                      selected
                        ? "border-cobalt bg-cobalt-soft/70"
                        : "border-line bg-surface hover:border-cobalt/60 hover:bg-sunk/60"
                    }`}
                  >
                    <div>
                      <p className="flex items-center gap-1.5 font-display text-base font-extrabold text-ink tabular-nums">
                        <Clock size={16} className="text-cobalt" aria-hidden="true" />
                        <span>{info.label}</span>
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-mute">{info.tag}</p>
                    </div>
                    {selected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt text-white">
                        <Check size={12} aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Step 4: Learning Level / Style */}
          {step === 4 && (
            <div
              role="radiogroup"
              aria-label={onboardingUi.askLevelTitle}
              className="mt-6 grid grid-cols-2 gap-3"
            >
              {LEARNING_LEVEL_OPTIONS.map((level) => {
                const selected = chosenLevel === level;
                const label = onboardingUi.levelLabels[level];
                return (
                  <button
                    key={level}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    data-learning-level={level}
                    onClick={() => setChosenLevel(level)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-4 text-left transition ${
                      selected
                        ? "border-cobalt bg-cobalt-soft/70"
                        : "border-line bg-surface hover:border-cobalt/60 hover:bg-sunk/60"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-display text-base font-extrabold text-ink">
                      {level === "anything" ? (
                        <Compass size={17} className="shrink-0 text-cobalt" aria-hidden="true" />
                      ) : (
                        <Sparkles size={17} className="shrink-0 text-cobalt" aria-hidden="true" />
                      )}
                      <span>{label}</span>
                    </span>
                    {selected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt text-white">
                        <Check size={12} aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Navigation Footer */}
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-5">
            {step > 1 ? (
              <button type="button" onClick={goBack} className="btn-ghost whitespace-nowrap">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>{onboardingUi.backBtn}</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              disabled={step === 1 && !chosenNative}
              onClick={goNext}
              data-onboarding-next="true"
              className="btn-primary whitespace-nowrap !px-7 !py-3 text-base"
            >
              <span>{step === TOTAL_STEPS ? onboardingUi.finishBtn : onboardingUi.nextBtn}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
