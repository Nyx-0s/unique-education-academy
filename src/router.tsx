import { useEffect } from "react";
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
  useRouterState,
} from "@tanstack/react-router";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { MobileNav } from "./components/MobileNav";
import { Preloader } from "./components/Preloader";
import { HomePage } from "./pages/HomePage";
import { EducationPage } from "./pages/EducationPage";
import { ImmigrationPage } from "./pages/ImmigrationPage";
import { ExamsPage } from "./pages/ExamsPage";
import { ContactPage } from "./pages/ContactPage";
import { AboutPage } from "./pages/AboutPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { GalleryPage } from "./pages/GalleryPage";
import { DestinationsPage } from "./pages/DestinationsPage";
import { LanguagePage } from "./pages/LanguagePage";

function SiteLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Preloader />
      <span id="top" />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" key={pathname} className="page-enter">
        <Outlet />
      </main>
      <SiteFooter />
      <MobileNav />
    </>
  );
}

const rootRoute = createRootRoute({
  component: SiteLayout,
  notFoundComponent: NotFoundPage,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const educationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/education",
  component: EducationPage,
});

const immigrationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/immigration",
  component: ImmigrationPage,
});

const examsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/exams",
  component: ExamsPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: GalleryPage,
});

const destinationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/destinations",
  component: DestinationsPage,
});

const languageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/language",
  component: LanguagePage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  educationRoute,
  immigrationRoute,
  examsRoute,
  contactRoute,
  aboutRoute,
  galleryRoute,
  destinationsRoute,
  languageRoute,
]);

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
