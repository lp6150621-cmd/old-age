import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Q as QUIZZES, S as SiteLayout, a as InContentLeaderboardAd, c as QuizCard, N as NativeAd } from "./quizzes-DJyfIhgE.js";
import "@tanstack/react-router";
function QuizzesPage() {
  const [pages, setPages] = useState(2);
  useEffect(() => {
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 600) {
        setPages((p) => p < 8 ? p + 1 : p);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const deck = Array.from({
    length: pages
  }).flatMap((_, p) => QUIZZES.map((q, i) => ({
    ...q,
    _key: `${p}-${i}-${q.slug}`
  })));
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-6xl px-4 py-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-4xl text-[var(--color-navy)] md:text-5xl", children: "The Endless Nostalgia Wall" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 max-w-2xl text-lg text-[var(--color-ink)]", children: "Forgotten slang, drive-in nights, candy you can't find anymore — pick one and drift back to the good old days." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-3xl px-4", children: /* @__PURE__ */ jsx(InContentLeaderboardAd, {}) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-6xl px-4 py-8", children: [
      /* @__PURE__ */ jsx("div", { className: "columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-5 [&>*]:break-inside-avoid", children: deck.map((q, idx) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(QuizCard, { quiz: q, eager: idx < 4 }),
        idx > 0 && idx % 8 === 0 && /* @__PURE__ */ jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsx(NativeAd, {}) })
      ] }, q._key)) }),
      /* @__PURE__ */ jsx("p", { className: "mt-8 text-center text-sm text-[var(--color-muted-foreground)]", children: "Loading more nostalgia…" })
    ] })
  ] });
}
export {
  QuizzesPage as component
};
