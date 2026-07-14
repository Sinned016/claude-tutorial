"use client";

import { useState } from "react";
import Link from "next/link";
import { posts } from "@/lib/posts";
import Button from "@/app/ui/button";

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function BlogPage() {
  const [ordered, setOrdered] = useState(() => shuffled(posts));

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-black dark:text-zinc-50">
          Blog
        </h1>
        <Button variant="secondary" onClick={() => setOrdered(shuffled(posts))}>
          Shuffle
        </Button>
      </div>
      <ul className="flex flex-col gap-4">
        {ordered.map((post) => (
          <li
            key={post.id}
            className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
          >
            <div className="mb-1 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {post.tag}
              </span>
              <span>{post.date}</span>
            </div>
            <h2 className="text-lg font-semibold text-black dark:text-zinc-50">
              {post.title}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {post.excerpt}
            </p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">
              by {post.author}
            </p>
          </li>
        ))}
      </ul>
      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
      >
        &larr; Back home
      </Link>
    </div>
  );
}
