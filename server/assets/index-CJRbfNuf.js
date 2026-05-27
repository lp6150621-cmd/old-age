import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteLayout, d as diner, b as InContentMediumRectangleAd, c as QuizCard, Q as QUIZZES } from "./quizzes-DJyfIhgE.js";
import "react";
function Home() {
  const featured = QUIZZES.slice(0, 6);
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsx("section", { className: "relative overflow-hidden border-b-2 border-[var(--color-ink)]", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:py-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-center", children: [
        /* @__PURE__ */ jsx("span", { className: "stamp mb-4 self-start bg-[var(--color-navy)] text-[var(--color-cream)]", children: "★ Vintage Americana ★" }),
        /* @__PURE__ */ jsxs("h1", { className: "font-serif text-4xl leading-[1.05] text-[var(--color-navy)] md:text-6xl", children: [
          "Only Real Americans Remember These",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-[var(--color-red)]", children: "Forgotten Slang Words" })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "mt-4 text-lg text-[var(--color-ink)] md:text-xl", children: [
          /* @__PURE__ */ jsx("strong", { className: "text-[var(--color-red)]", children: "98% Fail" }),
          " This Nostalgia Quiz. Can you prove you grew up the old-school way?"
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/quiz/$slug", params: {
          slug: "forgotten-slang"
        }, className: "retro-btn mt-6 inline-block self-start bg-[var(--color-red)] px-8 py-4 text-xl text-[var(--color-cream)]", children: "► START THE QUIZ" }),
        /* @__PURE__ */ jsx("ul", { className: "mt-6 grid grid-cols-2 gap-3 text-sm", children: ["10 quick questions", "Takes only 2 minutes", "Challenge your memory", "Compare with friends"].map((f) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2 rounded border border-[var(--color-ink)] bg-[var(--color-card)] px-3 py-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-[var(--color-red)]", children: "★" }),
          f
        ] }, f)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("div", { className: "paper-card overflow-hidden rounded-lg rotate-1", children: /* @__PURE__ */ jsx("img", { src: diner, alt: "Vintage American diner with classic red Cadillac at sunset", width: 1536, height: 1024, className: "h-full w-full object-cover" }) }),
        /* @__PURE__ */ jsx("div", { className: "absolute -bottom-4 -left-4 stamp bg-[var(--color-yellow)] text-[var(--color-ink)] text-lg shadow-lg", children: "EST. 1955" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-3xl px-4 py-6", children: /* @__PURE__ */ jsx(InContentMediumRectangleAd, {}) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-6xl px-4 py-10", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-[var(--color-navy)] md:text-4xl", children: "Hot Quizzes This Week" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-[var(--color-muted-foreground)]", children: "Pick a memory. We'll take you back." }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: featured.map((q, i) => /* @__PURE__ */ jsx(QuizCard, { quiz: q, eager: i < 3 }, q.slug)) }),
      /* @__PURE__ */ jsx("div", { className: "mt-8 text-center", children: /* @__PURE__ */ jsx(Link, { to: "/quizzes", className: "retro-btn inline-block bg-[var(--color-navy)] px-6 py-3 text-[var(--color-cream)]", children: "SEE ALL QUIZZES" }) })
    ] })
  ] });
}
export {
  Home as component
};
