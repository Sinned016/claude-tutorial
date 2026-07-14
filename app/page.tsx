import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 bg-zinc-50 px-6 text-center dark:bg-black">
      <div className="flex flex-col items-center gap-3">
        <h1 className="text-6xl font-bold tracking-tight text-black dark:text-zinc-50">
          Shinobi
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Welcome!
        </p>
      </div>
      <div className="flex flex-row gap-4">
        <Link
          href="/blog"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
        >
          Random Blog Posts
        </Link>
        <Link
          href="/components"
          className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          Components
        </Link>
      </div>
    </div>
  );
}
