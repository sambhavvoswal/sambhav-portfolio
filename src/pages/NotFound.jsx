import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-wrapper flex items-center justify-center min-h-screen px-4">
      <div className="text-center">
        <span className="font-mono text-8xl font-bold text-[--border] block mb-4">404</span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-[--text-primary] mb-4">
          Page Not Found
        </h1>
        <p className="text-[--text-secondary] mb-8 max-w-md mx-auto">
          Looks like you've wandered into the void. Let's get you back.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[--accent] text-white
            text-sm font-semibold hover:bg-blue-500 transition-all duration-200 min-h-[44px]"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
