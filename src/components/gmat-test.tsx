import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Clock3, RotateCcw, X } from "lucide-react";
import { buttonClasses } from "@/components/brand";
import { ConsultationLink } from "@/components/consultation-link";
import {
  calculateScore,
  estimatePercentile,
  GMAT_TESTS,
  ordinalSuffix,
  sectionStats,
  selectNextQuestion,
  updateTheta,
  type GmatResponse,
  type TestType,
} from "@/lib/gmat";
import { cn } from "@/lib/utils";

type Phase = "intro" | "running" | "results";

function formatTime(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

export function GmatTest({ type }: { type: TestType }) {
  const config = GMAT_TESTS[type];
  const [phase, setPhase] = useState<Phase>("intro");
  const [responses, setResponses] = useState<GmatResponse[]>([]);
  const [theta, setTheta] = useState(0);
  const [currentId, setCurrentId] = useState(config.bank[0]?.id ?? 1);
  const [selected, setSelected] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(config.minutes * 60);

  const current = config.bank.find((question) => question.id === currentId) ?? config.bank[0];
  const score = useMemo(() => calculateScore(type, responses), [type, responses]);
  const percentile = estimatePercentile(score);
  const quant = sectionStats(config.bank, responses, "Quant");
  const verbal = sectionStats(config.bank, responses, "Verbal");

  useEffect(() => {
    if (phase !== "running") return;
    const timer = window.setInterval(() => setTimeLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "running" && timeLeft === 0) setPhase("results");
  }, [phase, timeLeft]);

  function start() {
    setResponses([]);
    setTheta(0);
    setCurrentId(config.bank[0]?.id ?? 1);
    setSelected(null);
    setTimeLeft(config.minutes * 60);
    setPhase("running");
  }

  function submitAnswer() {
    if (!current || selected === null || phase !== "running") return;
    const response = { questionId: current.id, selectedIndex: selected };
    const nextResponses = [...responses, response];
    const nextTheta = updateTheta(theta, current, selected === current.correctIndex);
    setResponses(nextResponses);
    setTheta(nextTheta);
    setSelected(null);
    const next = selectNextQuestion(type, nextResponses, nextTheta);
    if (!next) {
      setPhase("results");
    } else {
      setCurrentId(next.id);
    }
  }

  if (phase === "intro") {
    return (
      <main className="container-site py-12 sm:py-20">
        <Link
          to="/free-resources"
          className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          All free resources
        </Link>
        <div className="mt-8 grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-7 sm:p-12">
            <p className="eyebrow text-coral">Free adaptive diagnostic</p>
            <h1 className="mt-4 font-display text-6xl sm:text-7xl">{config.title}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              A focused Quant and Verbal workout that adjusts difficulty as you answer. Get an
              estimated GMAT Focus-style score and review every explanation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-xl bg-secondary/55 px-4 py-3">
                <p className="eyebrow text-muted-foreground">Questions</p>
                <p className="mt-1 font-display text-3xl">{config.bank.length}</p>
              </div>
              <div className="rounded-xl bg-secondary/55 px-4 py-3">
                <p className="eyebrow text-muted-foreground">Time limit</p>
                <p className="mt-1 font-display text-3xl">{config.minutes} min</p>
              </div>
              <div className="rounded-xl bg-secondary/55 px-4 py-3">
                <p className="eyebrow text-muted-foreground">Score scale</p>
                <p className="mt-1 font-display text-3xl">205–805</p>
              </div>
            </div>
            <button type="button" onClick={start} className={`${buttonClasses.primary} mt-9`}>
              Start the {config.shortTitle} test <ArrowRight className="size-4" />
            </button>
            <p className="mt-4 text-xs text-muted-foreground">
              No sign-up. Your responses stay in this browser tab.
            </p>
          </div>
          <div className="bg-primary p-7 text-primary-foreground sm:p-10">
            <p className="eyebrow text-lime">Before you begin</p>
            <div className="mt-8 space-y-7">
              {[
                "Find a quiet space and keep rough work nearby.",
                "Questions alternate between Quant and Verbal where possible.",
                "Each answer is final; there is no going back.",
                "The timer starts immediately and unanswered items count as incorrect.",
                "Your estimated score, section breakdown, and explanations appear at the end.",
              ].map((item, index) => (
                <div key={item} className="flex gap-4">
                  <span className="font-display text-3xl text-lime">0{index + 1}</span>
                  <p className="text-sm leading-6 text-primary-foreground/75">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-muted-foreground">
          This is a short practice diagnostic, not an official GMAT exam. The score and percentile
          are estimates and should guide preparation—not be treated as an official result.
        </p>
      </main>
    );
  }

  if (phase === "running" && current) {
    const progress = (responses.length / config.bank.length) * 100;
    return (
      <main className="container-site max-w-5xl py-8 sm:py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-coral">{config.title}</p>
            <p className="mt-1 text-sm font-bold">
              Question {responses.length + 1} of {config.bank.length}
            </p>
          </div>
          <div
            className={cn(
              "flex items-center gap-2 rounded-full bg-card px-4 py-2 font-mono text-lg font-bold tabular-nums",
              timeLeft <= 60 && "bg-destructive text-destructive-foreground",
            )}
          >
            <Clock3 className="size-5" />
            {formatTime(timeLeft)}
          </div>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-coral transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <section className="mt-6 rounded-3xl border bg-card p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-extrabold",
                current.section === "Quant" ? "bg-lime" : "bg-sage",
              )}
            >
              {current.section}
            </span>
            <span className="text-xs text-muted-foreground">Adaptive difficulty</span>
            <span className="flex gap-1" aria-label={`Difficulty ${current.difficulty} out of 5`}>
              {[1, 2, 3, 4, 5].map((level) => (
                <span
                  key={level}
                  className={cn(
                    "size-2 rounded-full bg-secondary",
                    level <= current.difficulty && "bg-coral",
                  )}
                />
              ))}
            </span>
          </div>
          <h1 className="mt-7 max-w-4xl font-display text-3xl leading-tight sm:text-4xl">
            {current.stem}
          </h1>
          <fieldset className="mt-8">
            <legend className="sr-only">Choose one answer</legend>
            <div className="space-y-3">
              {current.options.map((option, index) => (
                <label
                  key={option}
                  className={cn(
                    "flex cursor-pointer items-start gap-4 rounded-xl border p-4 text-sm leading-6 transition hover:border-coral",
                    selected === index && "border-coral bg-secondary/45",
                  )}
                >
                  <input
                    type="radio"
                    name={`question-${current.id}`}
                    value={index}
                    checked={selected === index}
                    onChange={() => setSelected(index)}
                    className="mt-1 size-4 accent-[var(--color-primary)]"
                  />
                  <span className="font-bold text-coral">{String.fromCharCode(65 + index)}</span>
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">Your answer is final once submitted.</p>
            <button
              type="button"
              disabled={selected === null}
              onClick={submitAnswer}
              className={`${buttonClasses.primary} disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {responses.length + 1 === config.bank.length
                ? "Finish & see results"
                : "Submit answer"}
              <ArrowRight className="size-4" />
            </button>
          </div>
        </section>
        <button
          type="button"
          className="mt-5 text-xs font-semibold text-muted-foreground underline underline-offset-4"
          onClick={() => {
            if (
              window.confirm("Finish this test now? Unanswered questions will count as incorrect.")
            )
              setPhase("results");
          }}
        >
          Finish test early
        </button>
      </main>
    );
  }

  const review = responses
    .map((response) => ({
      response,
      question: config.bank.find((item) => item.id === response.questionId),
    }))
    .filter((item) => item.question);
  const unanswered = config.bank.filter(
    (question) => !responses.some((response) => response.questionId === question.id),
  );

  return (
    <main className="container-site py-12 sm:py-16">
      <section className="overflow-hidden rounded-3xl bg-primary text-primary-foreground">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="p-7 text-center sm:p-10">
            <p className="eyebrow text-lime">Your estimated score</p>
            <p className="mt-5 font-display text-[7rem] leading-none text-lime">{score}</p>
            <p className="text-sm text-primary-foreground/60">on the 205–805 scale</p>
            <p className="mx-auto mt-5 inline-flex rounded-full bg-primary-foreground/10 px-4 py-2 text-sm font-bold">
              ≈ {percentile}
              {ordinalSuffix(percentile)} percentile
            </p>
            <div className="mt-8 h-2 rounded-full bg-primary-foreground/15">
              <div
                className="h-2 rounded-full bg-lime"
                style={{ width: `${((score - 205) / 600) * 100}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-[0.65rem] text-primary-foreground/50">
              <span>205</span>
              <span>505</span>
              <span>805</span>
            </div>
          </div>
          <div className="bg-primary-foreground/5 p-7 sm:p-10">
            <p className="eyebrow text-lime">Section snapshot</p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-primary-foreground/10 p-5">
                <p className="text-sm text-primary-foreground/60">Quantitative</p>
                <p className="mt-2 font-display text-4xl">
                  {quant.correct} / {quant.total}
                </p>
                <p className="text-xs text-primary-foreground/50">correct answers</p>
              </div>
              <div className="rounded-2xl bg-primary-foreground/10 p-5">
                <p className="text-sm text-primary-foreground/60">Verbal</p>
                <p className="mt-2 font-display text-4xl">
                  {verbal.correct} / {verbal.total}
                </p>
                <p className="text-xs text-primary-foreground/50">correct answers</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-6 text-primary-foreground/70">
              Use the review below to spot patterns, not just mistakes. Revisit the underlying
              concept, then retry a similar problem without the timer.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ConsultationLink className={buttonClasses.lime} />
              <button type="button" onClick={start} className={buttonClasses.light}>
                <RotateCcw className="size-4" />
                Retake test
              </button>
              <Link
                to={type === "micro" ? "/tests/mini" : "/tests/micro"}
                className={buttonClasses.light}
              >
                Try the {type === "micro" ? "Mini" : "Micro"} <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-5 text-muted-foreground">
        Estimated diagnostic result only. It is not an official GMAT score or an admissions
        prediction.
      </p>
      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-coral">Learn from every item</p>
            <h2 className="mt-2 font-display text-5xl">Answer review</h2>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">
            {responses.length} answered · {unanswered.length} unanswered
          </p>
        </div>
        <div className="mt-7 space-y-4">
          {review.map(({ response, question }, index) => {
            if (!question) return null;
            const correct = response.selectedIndex === question.correctIndex;
            return (
              <details key={question.id} className="group rounded-2xl border bg-card p-5 open:pb-6">
                <summary className="flex cursor-pointer list-none items-start gap-4">
                  <span
                    className={cn(
                      "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full",
                      correct ? "bg-lime" : "bg-coral",
                    )}
                  >
                    {correct ? <Check className="size-4" /> : <X className="size-4" />}
                  </span>
                  <span className="flex-1">
                    <span className="text-xs font-bold text-muted-foreground">
                      Question {index + 1} · {question.section} · Difficulty {question.difficulty}/5
                    </span>
                    <span className="mt-1 block font-display text-2xl leading-snug">
                      {question.stem}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 text-xs font-bold",
                      correct ? "text-success" : "text-destructive",
                    )}
                  >
                    {correct ? "Correct" : "Review"}
                  </span>
                </summary>
                <div className="ml-11 mt-5 border-t pt-5 text-sm leading-6">
                  <p>
                    <strong>Your answer:</strong>{" "}
                    {response.selectedIndex === null
                      ? "Not answered"
                      : question.options[response.selectedIndex]}
                  </p>
                  {!correct && (
                    <p className="mt-2">
                      <strong>Correct answer:</strong> {question.options[question.correctIndex]}
                    </p>
                  )}
                  <p className="mt-4 rounded-xl bg-secondary/45 p-4 text-muted-foreground">
                    {question.explanation}
                  </p>
                </div>
              </details>
            );
          })}
          {unanswered.map((question) => (
            <details key={question.id} className="rounded-2xl border border-dashed bg-card p-5">
              <summary className="cursor-pointer font-bold">
                Unanswered · {question.section} · Question {question.id}
              </summary>
              <div className="mt-4 text-sm leading-6">
                <p>{question.stem}</p>
                <p className="mt-3">
                  <strong>Correct answer:</strong> {question.options[question.correctIndex]}
                </p>
                <p className="mt-3 text-muted-foreground">{question.explanation}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
      <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl bg-lime p-7 text-center sm:flex-row sm:text-left">
        <div>
          <h2 className="font-display text-4xl">Turn this diagnostic into a plan.</h2>
          <p className="mt-2 text-sm">
            Talk through your score, target schools, and next steps with Ankur.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <ConsultationLink />
          <Link to="/profile-evaluation" className={buttonClasses.outline}>
            Evaluate my profile <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
