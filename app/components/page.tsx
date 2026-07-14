import Link from "next/link";
import Button, { ButtonVariant } from "@/app/ui/button";

const variants: { name: ButtonVariant; label: string }[] = [
  { name: "primary", label: "Primary" },
  { name: "secondary", label: "Secondary" },
  { name: "success", label: "Success" },
  { name: "warning", label: "Warning" },
  { name: "danger", label: "Danger" },
];

const dummyUsers = [
  { id: 1, name: "Kakashi Hatake", role: "Admin", status: "Active" },
  { id: 2, name: "Iruka Umino", role: "Editor", status: "Active" },
  { id: 3, name: "Anko Mitarashi", role: "Viewer", status: "Suspended" },
  { id: 4, name: "Yamato Tenzo", role: "Editor", status: "Invited" },
];

const statusClasses: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  Suspended: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  Invited: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
};

export default function ComponentsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-12 px-6 py-16">
      <div>
        <h1 className="text-3xl font-bold text-black dark:text-zinc-50">
          Components
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Buttons, states, and dummy data for reference.
        </p>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
          Buttons
        </h2>
        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-100 text-xs uppercase text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-medium">Variant</th>
                <th className="px-4 py-3 font-medium">Default</th>
                <th className="px-4 py-3 font-medium">Disabled</th>
              </tr>
            </thead>
            <tbody>
              {variants.map(({ name, label }) => (
                <tr key={name} className="border-t border-zinc-200 dark:border-zinc-800">
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {label}
                  </td>
                  <td className="px-4 py-3">
                    <Button variant={name}>{label}</Button>
                  </td>
                  <td className="px-4 py-3">
                    <Button variant={name} disabled>
                      {label}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
          Dummy data table
        </h2>
        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-100 text-xs uppercase text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {dummyUsers.map((user) => (
                <tr key={user.id} className="border-t border-zinc-200 dark:border-zinc-800">
                  <td className="px-4 py-3 text-black dark:text-zinc-50">
                    {user.name}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {user.role}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusClasses[user.status]}`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="danger" disabled={user.status === "Suspended"}>
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
          Stat cards
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Active Users", value: "1,204" },
            { label: "Posts Published", value: "342" },
            { label: "Pending Invites", value: "8" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <p className="text-xs uppercase text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </p>
              <p className="mt-1 text-2xl font-bold text-black dark:text-zinc-50">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
      >
        &larr; Back home
      </Link>
    </div>
  );
}
