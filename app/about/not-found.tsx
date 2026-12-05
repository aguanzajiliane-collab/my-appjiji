import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8 text-center">
      <h1 className="text-4xl font-bold">404</h1>

      <h2 className="mt-4 text-2xl font-bold">
        Project Not Found
      </h2>

      <p className="mt-2 text-gray-600">
        Sorry, the project you are looking for does not exist.
      </p>

      <Link href="/" className="mt-4 inline-block underline">
        Back to Home
      </Link>
    </main>
  );
}
