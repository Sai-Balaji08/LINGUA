"use client";

import { ArrowLeft, BookmarkCheck, BookmarkPlus, CheckCircle2, Plus, Search, Trash2, Volume2 } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AppHeader } from "@/components/AppHeader";
import { speak } from "@/components/exercise/ExerciseInput";
import { useLearner } from "@/components/LearnerProvider";
import { getCourseVocabulary } from "@/lib/i18n/curriculum";
import { languageNameIn } from "@/lib/i18n/languages";
import { formatText } from "@/lib/i18n/translations";
import type { Rating } from "@/lib/srs";

export function VocabularyView() {
  const {
    nativeLang,
    targetLang,
    ui,
    course,
    pairSavedWords,
    dueWords,
    speechSupported,
    saveLessonVocab,
    addCustomVocab,
    removeVocab,
    reviewVocab,
  } = useLearner();

  const [reviewMode, setReviewMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") === "review") setReviewMode(true);
  }, []);
  const [reviewQueue, setReviewQueue] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);

  const [tab, setTab] = useState<"all" | "due" | "mastered">("all");
  const [query, setQuery] = useState("");
  const [customTerm, setCustomTerm] = useState("");
  const [customMeaning, setCustomMeaning] = useState("");

  const targetName = languageNameIn(targetLang, nativeLang);
  const nativeName = languageNameIn(nativeLang, nativeLang);

  const library = useMemo(
    () => getCourseVocabulary(nativeLang, targetLang),
    [nativeLang, targetLang],
  );
  const savedIds = useMemo(() => new Set(pairSavedWords.map((w) => w.id)), [pairSavedWords]);

  const filteredDeck = useMemo(() => {
    const q = query.trim().toLowerCase();
    const now = Date.now();
    return pairSavedWords.filter((w) => {
      if (tab === "due" && new Date(w.due_at).getTime() > now) return false;
      if (tab === "mastered" && w.repetitions < 2) return false;
      if (!q) return true;
      return (
        w.term.toLowerCase().includes(q) ||
        w.translation.toLowerCase().includes(q) ||
        (w.transliteration?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [pairSavedWords, tab, query]);

  function startReview() {
    const ids = (dueWords.length > 0 ? dueWords : pairSavedWords).map((w) => w.id);
    if (!ids.length) return;
    setReviewQueue(ids);
    setRevealed(false);
    setReviewMode(true);
  }

  function handleRate(rating: Rating) {
    const currentId = reviewQueue[0];
    if (!currentId) return;
    reviewVocab(currentId, rating);
    setRevealed(false);
    setReviewQueue((q) => q.slice(1));
  }

  function handleAddCustom(e: FormEvent) {
    e.preventDefault();
    if (!customTerm.trim() || !customMeaning.trim()) return;
    addCustomVocab(customTerm, customMeaning);
    setCustomTerm("");
    setCustomMeaning("");
  }

  /* ------------------------------ FLASHCARD REVIEW MODE ------------------------------ */
  if (reviewMode) {
    const activeIds = reviewQueue.length > 0 ? reviewQueue : dueWords.map((w) => w.id);
    const currentCard = pairSavedWords.find((w) => w.id === activeIds[0]) ?? null;

    return (
      <div className="min-h-screen bg-paper text-ink">
        <AppHeader />
        <main className="mx-auto max-w-xl space-y-6 px-4 py-10 sm:px-6">
          <button
            type="button"
            onClick={() => setReviewMode(false)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute hover:text-ink"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{ui.backToWords}</span>
          </button>

          {!currentCard ? (
            <div className="card p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-soft text-mint">
                <CheckCircle2 size={30} />
              </div>
              <h1 className="mt-4 font-display text-2xl font-extrabold">{ui.reviewDoneTitle}</h1>
              <p className="mt-2 text-sm text-mute">{ui.reviewDoneBody}</p>
              <button
                type="button"
                onClick={() => setReviewMode(false)}
                className="btn-primary mt-6"
              >
                {ui.backToWords}
              </button>
            </div>
          ) : (
            <div className="card p-6 text-center sm:p-10">
              <p className="text-xs font-bold uppercase tracking-wider text-mute tabular-nums">
                {activeIds.length}
              </p>

              <p className="mt-4 font-script text-3xl font-extrabold text-ink" lang={course.targetLocale}>
                {currentCard.term}
              </p>
              {currentCard.transliteration && (
                <p className="mt-2 text-base font-semibold text-cobalt">{currentCard.transliteration}</p>
              )}

              {speechSupported && (
                <button
                  type="button"
                  onClick={() => speak(currentCard.term, course.targetLocale)}
                  className="btn-ghost mt-4"
                >
                  <Volume2 size={16} className="text-cobalt" aria-hidden="true" />
                  <span>{ui.playAudio}</span>
                </button>
              )}

              {!revealed ? (
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="btn-primary w-full !py-3 text-base"
                  >
                    {ui.showAnswerBtn}
                  </button>
                </div>
              ) : (
                <div className="mt-8 space-y-6 border-t border-line pt-6">
                  <div>
                    <p className="font-script text-2xl font-bold text-ink">{currentCard.translation}</p>
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => speak(currentCard.translation, course.nativeLocale)}
                        className="btn-quiet mt-2 text-xs"
                      >
                        <Volume2 size={14} aria-hidden="true" />
                        <span>{ui.listenInNative}</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {([
                      [0, ui.rateAgain, "border-coral text-coral hover:bg-coral-soft"],
                      [1, ui.rateHard, "border-saffron text-ink hover:bg-saffron-soft"],
                      [2, ui.rateGood, "border-cobalt text-cobalt hover:bg-cobalt-soft"],
                      [3, ui.rateEasy, "border-mint text-mint hover:bg-mint-soft"],
                    ] as const).map(([rating, label, tone]) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => handleRate(rating)}
                        className={`rounded-xl border-2 bg-surface px-3 py-2.5 text-sm font-bold transition ${tone}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  /* ------------------------------ DECK & LIBRARY MODE ------------------------------ */
  return (
    <div className="min-h-screen bg-paper text-ink">
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">{ui.vocabTitle}</h1>
            <p className="mt-1 text-sm text-mute sm:text-base">{ui.vocabSubtitle}</p>
          </div>

          {pairSavedWords.length > 0 && (
            <button type="button" onClick={startReview} className="btn-primary whitespace-nowrap">
              {formatText(ui.reviewDueBtn, {
                count: dueWords.length > 0 ? dueWords.length : pairSavedWords.length,
              })}
            </button>
          )}
        </header>

        {/* Filter & Search Bar */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-line bg-sunk p-1">
              {(
                [
                  ["all", ui.tabAll],
                  ["due", ui.tabDue],
                  ["mastered", ui.tabMastered],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                    tab === id ? "bg-surface text-ink shadow-sm" : "text-mute hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.searchWordsPlaceholder}
                className="field !py-2 !pl-9 text-sm"
              />
            </div>
          </div>

          {filteredDeck.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="font-display text-lg font-bold text-ink">{ui.emptyDeckTitle}</p>
              <p className="mt-1 text-sm text-mute">{ui.emptyDeckBody}</p>
            </div>
          ) : (
            <ul className="card divide-y divide-line overflow-hidden">
              {filteredDeck.map((w) => (
                <li key={w.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-script text-lg font-bold text-ink" lang={course.targetLocale}>
                        {w.term}
                      </span>
                      {w.transliteration && (
                        <span className="text-sm font-semibold text-cobalt">({w.transliteration})</span>
                      )}
                    </div>
                    <p className="text-sm text-mute">{w.translation}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => speak(w.term, course.targetLocale)}
                        className="btn-ghost !px-2.5 !py-1.5 text-xs"
                        aria-label={formatText(ui.hearWord, { word: w.term })}
                      >
                        <Volume2 size={14} className="text-cobalt" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeVocab(w.id)}
                      className="btn-quiet !px-2.5 !py-1.5 text-xs hover:text-coral"
                      aria-label={ui.removeBtn}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Add Custom Word */}
        <section className="card p-5 sm:p-6">
          <h2 className="font-display text-lg font-extrabold">{ui.addOwnWordTitle}</h2>
          <form onSubmit={handleAddCustom} className="mt-4 grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label className="label text-xs">{formatText(ui.termInTarget, { target: targetName })}</label>
              <input
                type="text"
                required
                value={customTerm}
                onChange={(e) => setCustomTerm(e.target.value)}
                className="field"
              />
            </div>
            <div className="sm:col-span-5">
              <label className="label text-xs">{formatText(ui.meaningInNative, { native: nativeName })}</label>
              <input
                type="text"
                required
                value={customMeaning}
                onChange={(e) => setCustomMeaning(e.target.value)}
                className="field"
              />
            </div>
            <div className="flex items-end sm:col-span-2">
              <button type="submit" className="btn-primary w-full whitespace-nowrap">
                <Plus size={16} aria-hidden="true" />
                <span>{ui.addWordBtn}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Course Vocabulary Library */}
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold">{ui.wordLibraryTitle}</h2>
            <p className="mt-1 text-sm text-mute">{ui.wordLibrarySub}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {library.slice(0, 24).map((w) => {
              const isSaved = savedIds.has(w.id);
              return (
                <div key={w.id} className="card flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-script text-base font-bold text-ink" lang={course.targetLocale}>
                      {w.term}
                    </p>
                    {w.transliteration && (
                      <p className="truncate text-xs font-semibold text-cobalt">{w.transliteration}</p>
                    )}
                    <p className="truncate text-sm text-mute">{w.translation}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => speak(w.term, course.targetLocale)}
                        className="btn-ghost !px-2.5 !py-1.5 text-xs"
                        aria-label={formatText(ui.hearWord, { word: w.term })}
                      >
                        <Volume2 size={14} className="text-cobalt" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={isSaved}
                      onClick={() => saveLessonVocab([w])}
                      className={isSaved ? "btn-quiet !px-3 !py-1.5 text-xs text-mint" : "btn-ghost !px-3 !py-1.5 text-xs"}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck size={14} aria-hidden="true" />
                          <span>{ui.savedLabel}</span>
                        </>
                      ) : (
                        <>
                          <BookmarkPlus size={14} aria-hidden="true" />
                          <span>{ui.saveWordBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
