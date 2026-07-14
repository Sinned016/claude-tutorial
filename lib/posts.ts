export type Post = {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  tag: string;
};

export const posts: Post[] = [
  {
    id: "1",
    title: "The Art of Silent Refactoring",
    excerpt:
      "How to restructure a codebase without anyone noticing until the PR lands.",
    author: "Hattori H.",
    date: "2026-02-11",
    tag: "Engineering",
  },
  {
    id: "2",
    title: "Five Shadow Clones of Your Test Suite",
    excerpt: "Parallelizing CI so your pipeline finishes before your coffee cools.",
    author: "Momochi S.",
    date: "2026-03-02",
    tag: "DevOps",
  },
  {
    id: "3",
    title: "Vanishing Bugs: A Field Guide",
    excerpt: "Why the bug disappears the moment you add a console.log.",
    author: "Fuma K.",
    date: "2026-01-22",
    tag: "Debugging",
  },
  {
    id: "4",
    title: "Throwing Kunai at Race Conditions",
    excerpt: "A practical look at mutexes, locks, and other pointy objects.",
    author: "Iga T.",
    date: "2026-04-18",
    tag: "Concurrency",
  },
  {
    id: "5",
    title: "Stealth Deployments in Production",
    excerpt: "Ship features nobody can see until you flip the switch.",
    author: "Koga R.",
    date: "2026-05-06",
    tag: "Deployment",
  },
  {
    id: "6",
    title: "Reading the Enemy's Code",
    excerpt: "A survival guide to onboarding onto a legacy codebase.",
    author: "Sarutobi M.",
    date: "2026-06-30",
    tag: "Career",
  },
];
