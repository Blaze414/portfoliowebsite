import { Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { ErrorBoundary } from "react-error-boundary";
import Index from "./pages/Index.tsx";
import CaseStudy from "./pages/CaseStudy.tsx";
import NotFound from "./pages/NotFound.tsx";

/** Shown instead of a blank page if one fails to draw. */
const pageFailed = (
  <main className="min-h-screen flex flex-col items-center justify-center page-gutter text-center">
    <h1 className="type-section">This page didn't load</h1>
    <p className="text-muted-foreground leading-relaxed mt-6 mb-10 max-w-sm">
      Reload it to try again, or see my work on GitHub.
    </p>
    <a href="https://github.com/Blaze414" className="btn-solid">
      Open GitHub
    </a>
  </main>
);

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
    <MotionConfig reducedMotion="user">
      <ErrorBoundary fallback={pageFailed}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </MotionConfig>
  </ThemeProvider>
);

export default App;
