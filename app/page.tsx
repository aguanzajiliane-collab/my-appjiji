import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
        <h1 className="text-4xl font-bold">
          Hello, my name is Jiliane Aguanza
        </h1>

      <p className="mt-2">
        I am a college student who is learning Information Technology.
        I enjoy about being myself and live life to the fullest.
      </p>

      <Link
        href="/projects"
        className="mt-4 inline-block underline">
            See my projects
      </Link>

    </main>

    
  );
}
