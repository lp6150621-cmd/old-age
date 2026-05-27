import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { g as getQuiz, S as SiteLayout, b as InContentMediumRectangleAd, E as EngagementAd, r as relatedQuizzes, c as QuizCard } from "./quizzes-DJyfIhgE.js";
import { b as badge } from "./badge-Kuox4UHH.js";
import { a as Route } from "./router-BwWB0oj2.js";
import "@tanstack/react-query";
function QuizPage() {
  const {
    slug
  } = Route.useParams();
  const navigate = useNavigate();
  const quiz = getQuiz(slug);
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("question");
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [showedEngagement, setShowedEngagement] = useState(false);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [i, phase]);
  if (!quiz) {
    return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl px-4 py-20 text-center", children: [
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-3xl", children: "Quiz not found" }),
      /* @__PURE__ */ jsx(Link, { to: "/quizzes", className: "retro-btn mt-6 inline-block bg-[var(--color-red)] px-6 py-3 text-[var(--color-cream)]", children: "BROWSE QUIZZES" })
    ] }) });
  }
  const total = quiz.questions.length;
  const current = quiz.questions[i];
  const progress = useMemo(() => Math.round((i + (phase !== "question" ? 1 : 0)) / total * 100), [i, phase, total]);
  const pickAnswer = (idx) => {
    if (phase !== "question") return;
    setPicked(idx);
    if (idx === current.answer) setScore((s) => s + 1);
    setPhase("feedback");
  };
  const goNext = () => {
    const nextIndex = i + 1;
    if (nextIndex >= total) {
      navigate({
        to: "/results/$slug",
        params: {
          slug
        },
        search: {
          score,
          total
        }
      });
      return;
    }
    if (!showedEngagement && nextIndex >= Math.floor(total / 2)) {
      setShowedEngagement(true);
      setPhase("engagement");
      return;
    }
    setI(nextIndex);
    setPicked(null);
    setPhase("question");
  };
  const continueFromEngagement = () => {
    setI((x) => x + 1);
    setPicked(null);
    setPhase("question");
  };
  return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl px-4 pt-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-sm font-semibold text-[var(--color-navy)]", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "Question ",
          Math.min(i + 1, total),
          " / ",
          total
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          progress,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-2 h-3 overflow-hidden rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-cream)]", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-[var(--color-red)] transition-all duration-500", style: {
        width: `${progress}%`
      } }) })
    ] }),
    phase === "engagement" ? /* @__PURE__ */ jsx(EngagementCard, { score, answered: i + 1, total, onContinue: continueFromEngagement }) : /* @__PURE__ */ jsxs("article", { className: "paper-card rounded-lg p-5 md:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-2xl leading-tight text-[var(--color-navy)] md:text-3xl", children: current.q }),
      current.image && /* @__PURE__ */ jsx("img", { src: current.image, alt: "", loading: "lazy", width: 1024, height: 768, className: "mt-4 h-48 w-full rounded border-2 border-[var(--color-ink)] object-cover md:h-64" }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 grid gap-3", children: current.options.map((opt, idx) => {
        const correct = idx === current.answer;
        const isPicked = picked === idx;
        const showState = phase === "feedback";
        const base = "retro-btn w-full px-5 py-4 text-left text-lg font-semibold transition-colors";
        const cls = !showState ? "bg-[var(--color-cream)] text-[var(--color-ink)] hover:bg-[var(--color-yellow)]" : correct ? "bg-[oklch(0.78_0.18_140)] text-[var(--color-ink)]" : isPicked ? "bg-[var(--color-red)] text-[var(--color-cream)]" : "bg-[var(--color-cream)] text-[var(--color-ink)] opacity-70";
        return /* @__PURE__ */ jsxs("button", { onClick: () => pickAnswer(idx), disabled: showState, className: `${base} ${cls}`, children: [
          /* @__PURE__ */ jsxs("span", { className: "mr-2 inline-block w-7 text-center font-display", children: [
            String.fromCharCode(65 + idx),
            "."
          ] }),
          opt,
          showState && correct && /* @__PURE__ */ jsx("span", { className: "float-right", children: "✓" }),
          showState && isPicked && !correct && /* @__PURE__ */ jsx("span", { className: "float-right", children: "✗" })
        ] }, opt);
      }) }),
      phase === "feedback" && /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("span", { className: "font-serif text-lg text-[var(--color-navy)]", children: picked === current.answer ? "Nice memory! 🎉" : "Not quite — keep going!" }),
        /* @__PURE__ */ jsx("button", { onClick: goNext, className: "retro-btn bg-[var(--color-red)] px-6 py-3 text-[var(--color-cream)]", children: "NEXT QUESTION →" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "my-6", children: /* @__PURE__ */ jsx(InContentMediumRectangleAd, {}) }),
    /* @__PURE__ */ jsx(RelatedTease, { slug })
  ] }) });
}
function EngagementCard({
  score,
  answered,
  total,
  onContinue
}) {
  const pct = Math.max(45, Math.round(score / Math.max(answered, 1) * 100) + 25);
  return /* @__PURE__ */ jsxs("section", { className: "paper-card rounded-lg p-6 text-center md:p-10", children: [
    /* @__PURE__ */ jsx("img", { src: badge, alt: "", width: 160, height: 160, loading: "lazy", className: "mx-auto h-32 w-32 drop-shadow-md" }),
    /* @__PURE__ */ jsxs("h2", { className: "mt-4 font-serif text-3xl text-[var(--color-red)] md:text-4xl", children: [
      "You're Doing Better Than ",
      pct,
      "% Of Americans!"
    ] }),
    /* @__PURE__ */ jsxs("p", { className: "mt-3 text-lg text-[var(--color-ink)]", children: [
      score,
      " out of ",
      answered,
      " so far — your memory is sharper than most. The next round gets juicier. Keep going!"
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-6 h-4 overflow-hidden rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-cream)]", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-[var(--color-yellow)] transition-all duration-700", style: {
      width: `${pct}%`
    } }) }),
    /* @__PURE__ */ jsx("button", { onClick: onContinue, className: "retro-btn mt-8 bg-[var(--color-red)] px-8 py-4 text-xl text-[var(--color-cream)]", children: "► CONTINUE QUIZ" }),
    /* @__PURE__ */ jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsx(EngagementAd, {}) })
  ] });
}
function RelatedTease({
  slug
}) {
  const related = relatedQuizzes(slug, 3);
  return /* @__PURE__ */ jsxs("section", { className: "mt-8", children: [
    /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl text-[var(--color-navy)]", children: "More Nostalgia →" }),
    /* @__PURE__ */ jsx("div", { className: "mt-4 grid gap-4 sm:grid-cols-3", children: related.map((q) => /* @__PURE__ */ jsx(QuizCard, { quiz: q }, q.slug)) })
  ] });
}
export {
  QuizPage as component
};
