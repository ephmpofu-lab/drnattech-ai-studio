import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  redirect,
} from "@tanstack/react-router";
import { useEffect } from "react";

import { reportLovableError } from "../lib/lovable-error-reporting";
import i18n, { localeFromPathname } from "../lib/i18n";
import { usePageTracking } from "@/hooks/usePageTracking";

void i18n;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error(error);

  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back
          home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: ({ location }) => {
    const path = location.pathname.replace(/\/$/, "") || "/";
    const german = path === "/de" || path.startsWith("/de/");
    const base = german ? path.slice(3) || "/" : path;
    const prefix = german ? "/de" : "";
    let destination: string | undefined;
    if (base === "/ai-agent") destination = prefix + "/contact";
    else if (base === "/insights" || base.startsWith("/insights/")) destination = prefix + "/publications";
    else if (base === "/aisa" || base === "/aisa-v2" || base === "/frameworks" || base.startsWith("/frameworks-") || base.startsWith("/portfolio/")) destination = prefix + "/portfolio";
    if (destination) throw redirect({ href: destination, replace: true });
  },
  head: () => ({meta: [
    { charSet: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { title: "Dr. Ephraim Mpofu | Programme & Project Management Specialist" },
    { name: "description", content: "Environmental governance, research and international development. Evidence-led programme and project delivery." },
  ]}),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { pathname } = useLocation();

  usePageTracking();

  const locale = localeFromPathname(pathname);
  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
    document.documentElement.setAttribute("lang", locale);
  }, [locale]);

  return (
    <>
      <HeadContent />

      <a href="#main-content" className="skip-nav">
        Skip to main content
      </a>
      <QueryClientProvider client={queryClient}>
        <div id="main-content">
          <Outlet />
        </div>

      </QueryClientProvider>
    </>
  );
}
