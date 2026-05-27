import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
const appCss = "/assets/styles-C0AmSSq8.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$4 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lovable App" },
      { name: "description", content: "A USA nostalgia quiz website that tests your memory of 1950s-1980s American culture." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Lovable App" },
      { property: "og:description", content: "A USA nostalgia quiz website that tests your memory of 1950s-1980s American culture." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Lovable App" },
      { name: "twitter:description", content: "A USA nostalgia quiz website that tests your memory of 1950s-1980s American culture." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c62d97ef-f84d-47a2-a7fe-b443df445257/id-preview-432b8fd6--967f6e9e-0b0c-4d0d-88d0-978325a19699.lovable.app-1779795189479.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/c62d97ef-f84d-47a2-a7fe-b443df445257/id-preview-432b8fd6--967f6e9e-0b0c-4d0d-88d0-978325a19699.lovable.app-1779795189479.png" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$4.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(Outlet, {}) });
}
const $$splitComponentImporter$3 = () => import("./quizzes-DxFE8Rp7.js");
const Route$3 = createFileRoute("/quizzes")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
  head: () => ({
    meta: [{
      title: "All Nostalgia Quizzes — Vintage American Memories"
    }, {
      name: "description",
      content: "Browse every American nostalgia quiz: 80s toys, retro candy, vintage cars, classic TV and more."
    }]
  })
});
const $$splitComponentImporter$2 = () => import("./index-CJRbfNuf.js");
const Route$2 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  head: () => ({
    meta: [{
      title: "Only Real Americans Remember These Forgotten Slang Words — 98% Fail"
    }, {
      name: "description",
      content: "The ultimate American nostalgia quiz. 98% of people fail. Test your memory of forgotten slang, retro TV, classic candy and more."
    }]
  })
});
const $$splitComponentImporter$1 = () => import("./results._slug-D9NmxR4F.js");
const Route$1 = createFileRoute("/results/$slug")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  validateSearch: (s) => ({
    score: typeof s.score === "number" ? s.score : Number(s.score) || 0,
    total: typeof s.total === "number" ? s.total : Number(s.total) || 10
  }),
  head: ({
    params
  }) => ({
    meta: [{
      title: `Your ${params.slug.replace(/-/g, " ")} Results`
    }]
  })
});
const $$splitComponentImporter = () => import("./quiz._slug-BomZNRZP.js");
const Route = createFileRoute("/quiz/$slug")({
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  head: ({
    params
  }) => ({
    meta: [{
      title: `${params.slug.replace(/-/g, " ")} — Nostalgia Quiz`
    }, {
      name: "description",
      content: "98% fail this American nostalgia quiz. Can you score perfect?"
    }]
  })
});
const QuizzesRoute = Route$3.update({
  id: "/quizzes",
  path: "/quizzes",
  getParentRoute: () => Route$4
});
const IndexRoute = Route$2.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$4
});
const ResultsSlugRoute = Route$1.update({
  id: "/results/$slug",
  path: "/results/$slug",
  getParentRoute: () => Route$4
});
const QuizSlugRoute = Route.update({
  id: "/quiz/$slug",
  path: "/quiz/$slug",
  getParentRoute: () => Route$4
});
const rootRouteChildren = {
  IndexRoute,
  QuizzesRoute,
  QuizSlugRoute,
  ResultsSlugRoute
};
const routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$1 as R,
  Route as a,
  router as r
};
