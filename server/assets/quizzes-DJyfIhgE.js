import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
function AdSlot({ label = "Advertisement", height = 90, sticky }) {
  const stickyClass = sticky === "bottom" ? "fixed bottom-0 left-0 right-0 z-40 border-t-2" : sticky === "top" ? "sticky top-0 z-40 border-b-2" : "";
  return /* @__PURE__ */ jsx("div", { className: `${stickyClass} bg-[oklch(0.92_0.03_85)] border-[var(--color-ink)]`, children: /* @__PURE__ */ jsx(
    "div",
    {
      className: "mx-auto flex max-w-3xl items-center justify-center text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]",
      style: { minHeight: height },
      children: /* @__PURE__ */ jsxs("span", { className: "opacity-70", children: [
        "[ ",
        label,
        " ]"
      ] })
    }
  ) });
}
function StickyMobileAd() {
  return /* @__PURE__ */ jsx(AdSlot, { label: "Sticky Mobile Ad — 320×50", sticky: "bottom", height: 50 });
}
function InContentMediumRectangleAd() {
  return /* @__PURE__ */ jsx(AdSlot, { label: "In-content Ad — 300×250", height: 250 });
}
function InContentLargeRectangleAd() {
  return /* @__PURE__ */ jsx(AdSlot, { label: "In-content Ad — 336×280", height: 280 });
}
function InContentLeaderboardAd() {
  return /* @__PURE__ */ jsx(AdSlot, { label: "In-content Ad — 728×90", height: 90 });
}
function EngagementAd() {
  return /* @__PURE__ */ jsx(AdSlot, { label: "Engagement Ad — 336×280", height: 280 });
}
function NativeAd() {
  return /* @__PURE__ */ jsx(AdSlot, { label: "Native Ad", height: 200 });
}
function LiveActivity() {
  const [count, setCount] = useState(1284);
  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 7) - 2);
    }, 2200);
    return () => clearInterval(id);
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-yellow)] px-3 py-1 text-sm font-semibold text-[var(--color-ink)]", children: [
    /* @__PURE__ */ jsx("span", { className: "live-dot inline-block h-2 w-2 rounded-full bg-[var(--color-red)]" }),
    count.toLocaleString(),
    " Americans playing right now"
  ] });
}
function SiteLayout({ children }) {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen pb-24", children: [
    /* @__PURE__ */ jsxs("header", { className: "border-b-2 border-[var(--color-ink)] bg-[var(--color-cream)]", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-6xl items-center justify-between px-4 py-3", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "stamp bg-[var(--color-red)] text-[var(--color-cream)]", children: "USA" }),
          /* @__PURE__ */ jsx("span", { className: "font-serif text-xl text-[var(--color-navy)]", children: "Nostalgia Quiz Club" })
        ] }),
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/quizzes",
            className: "hidden text-sm font-semibold uppercase tracking-wider text-[var(--color-navy)] hover:text-[var(--color-red)] sm:inline",
            children: "All Quizzes"
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-6xl px-4 pb-3", children: /* @__PURE__ */ jsx(LiveActivity, {}) })
    ] }),
    /* @__PURE__ */ jsx("main", { children }),
    /* @__PURE__ */ jsx("footer", { className: "mt-12 border-t-2 border-[var(--color-ink)] bg-[oklch(0.92_0.03_85)]", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 py-6 text-center text-sm text-[var(--color-muted-foreground)]", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Nostalgia Quiz Club — Made in the USA 🇺🇸"
    ] }) }),
    /* @__PURE__ */ jsx(StickyMobileAd, {})
  ] });
}
function QuizCard({ quiz, eager = false }) {
  return /* @__PURE__ */ jsxs(
    Link,
    {
      to: "/quiz/$slug",
      params: { slug: quiz.slug },
      className: "paper-card group block overflow-hidden rounded-lg transition-transform hover:-translate-y-1",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "relative aspect-[4/3] overflow-hidden", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: quiz.image,
              alt: quiz.title,
              loading: eager ? "eager" : "lazy",
              width: 1024,
              height: 768,
              className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "absolute left-3 top-3 stamp bg-[var(--color-red)] text-[var(--color-cream)] text-xs", children: "NOSTALGIA" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-xl leading-tight text-[var(--color-navy)]", children: quiz.title }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-[var(--color-muted-foreground)]", children: quiz.subtitle }),
          /* @__PURE__ */ jsx("span", { className: "retro-btn mt-3 inline-block bg-[var(--color-yellow)] px-4 py-2 text-sm text-[var(--color-ink)]", children: "PLAY QUIZ →" })
        ] })
      ]
    }
  );
}
const diner = "/assets/hero-diner-CwrWdM1d.jpg";
const toys = "/assets/quiz-80s-toys-DcEBMt3m.jpg";
const candy = "/assets/quiz-candy-Cwm879ZG.jpg";
const cars = "/assets/quiz-cars-5yYV_en8.jpg";
const stores = "/assets/quiz-stores-C-43XZ6n.jpg";
const school = "/assets/quiz-school-CUEoqE4h.jpg";
const music = "/assets/quiz-music-BOtzujMF.jpg";
const kitchen = "/assets/quiz-kitchen-DzarHHep.jpg";
const tv = "/assets/quiz-tv-DJNOnSGS.jpg";
const cartoons = "/assets/quiz-cartoons-DH1Asnhg.jpg";
const food = "/assets/quiz-food-Byh6K5-N.jpg";
const QUIZZES = [
  {
    slug: "forgotten-slang",
    title: "Forgotten American Slang",
    subtitle: "Only Real Americans Remember These Words",
    image: diner,
    questions: [
      { q: "What did 'Groovy' mean in the 1970s?", options: ["Cool", "Angry", "Dangerous", "Rich"], answer: 0, image: diner },
      { q: "If something was 'The Cat's Pajamas', it was…", options: ["Annoying", "Excellent", "Soft", "Stolen"], answer: 1, image: cars },
      { q: "'Daddy-O' was a friendly way to say…", options: ["Father", "Buddy", "Boss", "Thief"], answer: 1, image: music },
      { q: "A '5-and-dime' was a…", options: ["Bar", "Cheap store", "Bus", "Police code"], answer: 1, image: stores },
      { q: "If a car was a 'Lemon', it was…", options: ["Yellow", "Defective", "Fast", "Stolen"], answer: 1, image: cars },
      { q: "'Threads' meant your…", options: ["Hair", "Clothes", "Friends", "Money"], answer: 1, image: toys },
      { q: "To 'Boogie' was to…", options: ["Sleep", "Dance", "Argue", "Run away"], answer: 1, image: music },
      { q: "A 'Square' person was…", options: ["Strong", "Boring/uncool", "Rich", "Honest"], answer: 1, image: school },
      { q: "'Far Out' meant…", options: ["Lost", "Amazing", "Distant", "Wrong"], answer: 1, image: cartoons },
      { q: "If someone said 'Catch you on the flip side', they meant…", options: ["See you later", "Turn around", "You're wrong", "Lend me money"], answer: 0, image: diner }
    ]
  },
  { slug: "80s-toys", title: "80s Toys Quiz", subtitle: "Did You Own These Classics?", image: toys, questions: [] },
  { slug: "vintage-stores", title: "Vintage American Stores", subtitle: "Remember When Shopping Felt Like This?", image: stores, questions: [] },
  { slug: "classic-candy", title: "Classic American Candy", subtitle: "The Sweets That Defined Childhood", image: candy, questions: [] },
  { slug: "vintage-cars", title: "Vintage American Cars", subtitle: "Detroit Iron of the Golden Era", image: cars, questions: [] },
  { slug: "80s-music", title: "80s Music Quiz", subtitle: "Can You Still Name These Hits?", image: music, questions: [] },
  { slug: "retro-kitchen", title: "Retro Kitchen Tools", subtitle: "Grandma's Kitchen Comes Back", image: kitchen, questions: [] },
  { slug: "childhood-cartoons", title: "Childhood Cartoons", subtitle: "Saturday Mornings Will Never Die", image: cartoons, questions: [] },
  { slug: "retro-tv-shows", title: "Retro TV Shows", subtitle: "Before Streaming Took Over", image: tv, questions: [] },
  { slug: "classic-foods", title: "Classic American Foods", subtitle: "Tastes That Time Forgot", image: food, questions: [] },
  { slug: "70s-school-life", title: "70s School Life", subtitle: "Chalkboards, Lockers & Lunch Trays", image: school, questions: [] }
];
const filler = [
  { q: "Which decade did the rotary phone dominate American homes?", options: ["1940s", "1950s–60s", "1980s", "1990s"], answer: 1 },
  { q: "What came BEFORE the VHS tape?", options: ["DVD", "Betamax", "Blu-ray", "Cassette"], answer: 1 },
  { q: "What was a 'TV dinner' served in?", options: ["Glass jar", "Aluminum tray", "Wood box", "Paper bag"], answer: 1 },
  { q: "Drive-in movies were watched from your…", options: ["Tent", "Car", "Lawn chair", "Boat"], answer: 1 },
  { q: "What did kids drink from glass bottles?", options: ["Milk", "Juice boxes", "Energy drinks", "Coffee"], answer: 0 },
  { q: "A 'soda jerk' worked at a…", options: ["Gas station", "Soda fountain", "Bowling alley", "Diner kitchen"], answer: 1 },
  { q: "Which game came in a long cardboard tube?", options: ["Monopoly", "Lite-Brite", "Etch A Sketch", "Lincoln Logs"], answer: 3 },
  { q: "Polaroid cameras were famous for…", options: ["Zoom", "Instant photos", "Video", "Tiny size"], answer: 1 },
  { q: "What replaced the 8-track tape?", options: ["Vinyl", "Cassette", "MP3", "CD"], answer: 1 },
  { q: "Which channel showed Saturday cartoons most famously?", options: ["HBO", "ABC/CBS/NBC", "MTV", "ESPN"], answer: 1 }
];
QUIZZES.forEach((quiz) => {
  if (quiz.questions.length === 0) {
    quiz.questions = filler.map((f, i) => ({ ...f, image: quiz.image }));
  }
});
const getQuiz = (slug) => QUIZZES.find((q) => q.slug === slug);
const relatedQuizzes = (slug, n = 4) => QUIZZES.filter((q) => q.slug !== slug).slice(0, n);
export {
  EngagementAd as E,
  InContentLargeRectangleAd as I,
  NativeAd as N,
  QUIZZES as Q,
  SiteLayout as S,
  InContentLeaderboardAd as a,
  InContentMediumRectangleAd as b,
  QuizCard as c,
  diner as d,
  getQuiz as g,
  relatedQuizzes as r
};
