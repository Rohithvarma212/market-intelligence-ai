"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-canvas-light dark:bg-canvas-dark text-text-primary-light dark:text-text-primary-dark p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-4xl font-bold font-display tracking-tight text-red-500">Error</h1>
        <h2 className="text-2xl font-semibold">Something went wrong!</h2>
        <p className="text-text-muted-light dark:text-text-muted-dark text-sm leading-relaxed">
          An error occurred inside the market intelligence visualization interface.
        </p>
        <button
          onClick={() => reset()}
          className="inline-block px-5 py-2.5 rounded text-sm font-semibold bg-primary text-white hover:bg-opacity-90 transition-all shadow-sm cursor-pointer"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
