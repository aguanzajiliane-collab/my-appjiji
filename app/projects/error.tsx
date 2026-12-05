"use client";

export default function Error({
  error,
  reset: retry,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Error loading project
      </h1>

      <p className="mt-2 text-red-500">
        {error.message}
      </p>

      <button
        onClick={retry}
        className="mt-4 inline-block underline"
      >
        Try Again
      </button>
    </main>
  );
}
