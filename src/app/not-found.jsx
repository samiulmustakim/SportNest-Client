import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-6xl font-extrabold text-emerald-600">404</p>
      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-3">
        Page Not Found
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-md">
        The page you are loaoking for does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-6 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
      >
        Back to Home
      </Link>
    </div>
  );
}