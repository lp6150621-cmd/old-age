import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { g as getQuiz, r as relatedQuizzes, S as SiteLayout, I as InContentLargeRectangleAd, c as QuizCard, a as InContentLeaderboardAd, Q as QUIZZES } from "./quizzes-DJyfIhgE.js";
import { b as badge } from "./badge-Kuox4UHH.js";
import { R as Route } from "./router-BwWB0oj2.js";
import "react";
import "@tanstack/react-query";
function ResultsPage() {
  const {
    slug
  } = Route.useParams();
  const {
    score = 0,
    total = 10
  } = Route.useSearch();
  const quiz = getQuiz(slug);
  const pct = Math.round(score / Math.max(total, 1) * 100);
  const verdict = pct >= 80 ? "You Are Officially Old School American!" : pct >= 50 ? "You Still Remember More Than Most People!" : "Your Memory Needs a Little Polishing — Try Another!";
  const related = relatedQuizzes(slug, 4);
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-3xl px-4 pt-8", children: /* @__PURE__ */ jsxs("div", { className: "paper-card rounded-lg p-6 text-center md:p-10", children: [
      /* @__PURE__ */ jsx("img", { src: badge, alt: "", width: 160, height: 160, className: "mx-auto h-36 w-36" }),
      /* @__PURE__ */ jsx("h1", { className: "mt-4 font-serif text-3xl text-[var(--color-red)] md:text-5xl", children: verdict }),
      /* @__PURE__ */ jsxs("p", { className: "mt-3 text-xl text-[var(--color-navy)]", children: [
        "You scored",
        " ",
        /* @__PURE__ */ jsxs("strong", { children: [
          score,
          " / ",
          total
        ] }),
        " ",
        "(",
        pct,
        "%)"
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mx-auto mt-4 max-w-md", children: [
        /* @__PURE__ */ jsx("div", { className: "h-4 overflow-hidden rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-cream)]", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-[var(--color-yellow)]", style: {
          width: `${pct}%`
        } }) }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-[var(--color-muted-foreground)]", children: "Top 12% of Americans ages 35+ score above 70%." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-3", children: [
        /* @__PURE__ */ jsx(ShareButton, { label: "Share on Facebook", url: `https://www.facebook.com/sharer/sharer.php?u=${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`, bg: "bg-[var(--color-navy)]" }),
        /* @__PURE__ */ jsx(ShareButton, { label: "Tweet Score", url: `https://twitter.com/intent/tweet?text=I+scored+${pct}%25+on+the+${quiz?.title || "Nostalgia"}+quiz!`, bg: "bg-[var(--color-red)]" }),
        /* @__PURE__ */ jsx(Link, { to: "/quiz/$slug", params: {
          slug
        }, className: "retro-btn bg-[var(--color-yellow)] px-5 py-3 text-[var(--color-ink)]", children: "REPLAY" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-3xl px-4 py-6", children: /* @__PURE__ */ jsx(InContentLargeRectangleAd, {}) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-6xl px-4 pb-12", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-[var(--color-navy)] md:text-4xl", children: "Related Nostalgia Quizzes" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-[var(--color-muted-foreground)]", children: "People who took this also loved these:" }),
      /* @__PURE__ */ jsx("div", { className: "mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4", children: related.map((q) => /* @__PURE__ */ jsx(QuizCard, { quiz: q }, q.slug)) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-3xl px-4", children: /* @__PURE__ */ jsx(InContentLeaderboardAd, {}) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-6xl px-4 py-10", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-[var(--color-navy)] md:text-4xl", children: "Leaderboard Vibes 🏆" }),
      /* @__PURE__ */ jsx("ol", { className: "paper-card mt-5 divide-y-2 divide-[var(--color-ink)] rounded-lg", children: [{
        name: "Betty from Ohio",
        s: 10
      }, {
        name: "Frank from Texas",
        s: 10
      }, {
        name: "Maggie from Florida",
        s: 9
      }, {
        name: "You",
        s: score
      }, {
        name: "Don from Michigan",
        s: 8
      }].sort((a, b) => b.s - a.s).map((row, idx) => /* @__PURE__ */ jsxs("li", { className: `flex items-center justify-between px-5 py-3 ${row.name === "You" ? "bg-[var(--color-yellow)]" : ""}`, children: [
        /* @__PURE__ */ jsxs("span", { className: "font-semibold", children: [
          "#",
          idx + 1,
          " ",
          row.name
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "font-display text-[var(--color-red)]", children: [
          row.s,
          " / 10"
        ] })
      ] }, idx)) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-6xl px-4 pb-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-[var(--color-navy)]", children: "Keep Playing →" }),
      /* @__PURE__ */ jsx("div", { className: "mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: QUIZZES.slice(0, 6).map((q) => /* @__PURE__ */ jsx(QuizCard, { quiz: q }, q.slug)) })
    ] })
  ] });
}
function ShareButton({
  label,
  url,
  bg
}) {
  return /* @__PURE__ */ jsx("a", { href: url, target: "_blank", rel: "noopener noreferrer", className: `retro-btn ${bg} px-5 py-3 text-[var(--color-cream)]`, children: label });
}
export {
  ResultsPage as component
};
