import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const response = await fetch(
    `http://localhost:3000/api/articles/${id}`
  );

  if (!response.ok) {
    notFound();
  }

  const data = await response.json();
  const article = data.articles;
  
  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            BlogNest.
          </Link>

          <Link
            href="/explore"
            className="font-medium text-slate-600 hover:text-indigo-600"
          >
            Explore Articles
          </Link>
        </div>
      </nav>

      <article className="mx-auto max-w-3xl px-5 py-12">
        <Link
          href="/explore"
          className="text-sm text-indigo-600 hover:underline"
        >
          ← Back to Explore
        </Link>

        <div className="mt-8">
          <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-semibold uppercase text-indigo-700">
            {article.category}
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 font-bold text-white">
              {article.author_name?.charAt(0) || "A"}
            </div>

            <div>
              <p className="font-semibold text-slate-800">
                {article.author_name}
              </p>
              <p className="text-sm text-slate-500">
                Published{" : "}
                {new Date(article.created_at + " UTC").toLocaleDateString("en-US", {
                   year: "numeric",
                   month: "long",
                   day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 whitespace-pre-wrap text-lg leading-9 text-slate-700">
          {article.content}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6">
          <Link
            href="/explore"
            className="font-semibold text-indigo-600 hover:underline"
          >
            ← Discover more articles
          </Link>
        </div>
      </article>
    </main>
  );
}