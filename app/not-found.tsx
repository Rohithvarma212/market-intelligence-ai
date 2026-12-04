import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-canvas-light dark:bg-canvas-dark text-text-primary-light dark:text-text-primary-dark p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-4xl font-bold font-display tracking-tight text-primary">404</h1>
        <h2 className="text-2xl font-semibold">Page Not Found</h2>
        <p className="text-text-muted-light dark:text-text-muted-dark text-sm leading-relaxed">
          The page you are looking for does not exist or has been moved as part of the automated market intelligence pipeline.
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 rounded text-sm font-semibold bg-primary text-white hover:bg-opacity-90 transition-all shadow-sm"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
