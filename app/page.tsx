import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold">
        Hello, my name is Jiliane Aguanza
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-700">
        I am a college student learning Information Technology. I enjoy being
        myself and living life to the fullest.
      </p>
      <Link
        href="/projects"
        className="mt-6 inline-block rounded bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
      >
        See my projects
      </Link>
    </div>
  );
}
