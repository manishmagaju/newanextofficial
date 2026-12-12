
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const categories = [
  "All",
  "Programming",
  "Web Development",
  "Artificial Intelligence",
  "Software Engineering",
  "IT Career",
];

const articles = [
  {
    id: 1,
    title: "How to Start Learning Programming in Nepal",
    description:
      "A beginner-friendly roadmap to start your programming journey, choose the right language and build your first project.",
    category: "Programming",
    date: "December 08, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    featured: true,
    slug: "start-learning-programming-nepal",
  },
  {
    id: 2,
    title: "Complete Web Development Roadmap for Beginners",
    description:
      "Learn HTML, CSS, JavaScript, React and Next.js with a structured roadmap designed for beginners.",
    category: "Web Development",
    date: "December 08, 2026",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    featured: false,
    slug: "web-development-roadmap",
  },
  {
    id: 3,
    title: "How Artificial Intelligence Is Changing Education",
    description:
      "Discover how AI tools are transforming classrooms, personalized learning and the future of education.",
    category: "Artificial Intelligence",
    date: "December 08, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
    featured: false,
    slug: "ai-changing-education",
  },
  {
    id: 4,
    title: "Software Engineering vs Web Development",
    description:
      "Understand the differences between software engineering and web development and explore career opportunities.",
    category: "Software Engineering",
    date: "December 08, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
    featured: false,
    slug: "software-engineering-vs-web-development",
  },
  {
    id: 5,
    title: "Top IT Career Opportunities in Nepal",
    description:
      "Explore software development, cybersecurity, cloud computing, AI and other growing IT career paths in Nepal.",
    category: "IT Career",
    date: "December 08, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900",
    featured: false,
    slug: "it-career-opportunities-nepal",
  },
  {
    id: 6,
    title: "Why JavaScript Is Important for Modern Developers",
    description:
      "Understand JavaScript fundamentals and why it remains essential for frontend and backend development.",
    category: "Programming",
    date: "December 08, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900",
    featured: false,
    slug: "javascript-for-modern-developers",
  },
];

export default function BlogPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" ||
        article.category === activeCategory;

      const matchesSearch =
        article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const featuredArticle = articles.find(
    (article) => article.featured
  );

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0F172A] px-6 py-24 text-white">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
            NewaNext Knowledge Hub
          </span>

          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
            Learn Technology.
            <span className="text-blue-400">
              {" "}Build Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Explore programming tutorials, web development,
            artificial intelligence and practical technology
            insights to grow your skills and IT career.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#articles"
              className="rounded-lg bg-amber-500 px-7 py-3 font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Explore Articles →
            </a>

            <Link
              href="/academy"
              className="rounded-lg border border-white/30 px-7 py-3 font-semibold transition hover:bg-white/10"
            >
              Explore Academy
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap gap-10 border-t border-white/10 pt-8">
            <div>
              <p className="text-3xl font-bold text-amber-400">
                {articles.length}+
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Learning Resources
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-amber-400">
                {categories.length - 1}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Technology Topics
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-amber-400">
                100%
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Learning Focused
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      {featuredArticle && (
        <section className="mx-auto max-w-7xl px-6 pt-16">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-amber-500" />
            <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Featured Article
            </span>
          </div>

          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
            <div className="h-64 overflow-hidden md:h-full">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="h-full min-h-[320px] w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12">
              <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                {featuredArticle.category}
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
                {featuredArticle.title}
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                {featuredArticle.description}
              </p>

              <div className="mt-6 text-sm text-slate-500">
                {featuredArticle.date} · {featuredArticle.readTime}
              </div>

              <p className="mt-8 text-sm font-semibold text-slate-400">
                Article page coming soon
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ARTICLES */}
      <section
        id="articles"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="font-bold uppercase tracking-wider text-blue-600">
              Knowledge & Insights
            </span>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Explore Our Articles
            </h2>

            <p className="mt-3 text-slate-600">
              Practical knowledge for curious minds and future developers.
            </p>
          </div>

          <div className="text-sm text-slate-500">
            {filteredArticles.length} articles found
          </div>
        </div>

        {/* SEARCH */}
        <div className="mt-9">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search programming, AI, web development..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* CATEGORY FILTER */}
        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* BLOG CARDS */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles
            .filter((article) => !article.featured)
            .map((article) => (
              <article
                key={article.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-blue-700 shadow">
                    {article.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="text-xs text-slate-400">
                    {article.date} · {article.readTime}
                  </div>

                  <h3 className="mt-4 text-xl font-bold leading-snug transition group-hover:text-blue-600">
                    {article.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                    {article.description}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <span className="text-sm font-bold text-slate-400">
                      Article coming soon
                    </span>
                  </div>
                </div>
              </article>
            ))}
        </div>

        {/* EMPTY STATE */}
        {filteredArticles.filter((article) => !article.featured).length === 0 && (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
            <h3 className="text-xl font-bold">
              No Articles Found
            </h3>

            <p className="mt-3 text-slate-500">
              Try another keyword or select a different category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-6 font-semibold text-blue-600 hover:underline"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-[#0F172A] px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <span className="font-bold uppercase tracking-widest text-amber-400">
            NewaNext Academy
          </span>

          <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">
            Turn Your Curiosity Into Skills.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Go beyond reading. Learn practical technology skills
            and build your future with NewaNext Academy.
          </p>

          <Link
            href="/academy"
            className="mt-8 inline-block rounded-lg bg-amber-500 px-8 py-4 font-bold text-slate-950 transition hover:bg-amber-400"
          >
            Start Learning Today →
          </Link>
        </div>
      </section>

    </main>
  );
}
