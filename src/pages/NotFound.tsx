import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center page-gutter text-center">
      <div>
        <h1 className="type-page">
          404
        </h1>
        <p className="text-muted-foreground leading-relaxed mt-6 mb-2 max-w-sm mx-auto">
          There is no page at this address:
        </p>
        <code className="font-mono text-sm text-primary block mb-10 break-all">
          {location.pathname}
        </code>
        <a
          href="/"
          className="btn-solid"
        >
          Back to home
        </a>
      </div>
    </main>
  );
};

export default NotFound;
