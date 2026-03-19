"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <p className="inline-block rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-semibold tracking-wide uppercase">
          EduTrend AI
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
          Build your future with data-driven learning trends.
        </h1>
        <p className="mt-4 text-muted max-w-2xl mx-auto">
          Discover high-growth skills, get personalized mentor guidance, and track practical learning paths for your career.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/trends" className="rounded-xl border border-primary/10 p-5 hover:border-primary/30 transition">
          <p className="text-xs uppercase tracking-wide text-muted">Explore</p>
          <h3 className="mt-2 text-xl font-semibold">Trend Explorer</h3>
          <p className="mt-2 text-sm text-muted">Browse real-time skills and market demand trends.</p>
        </Link>
        <Link href="/ai-mentor" className="rounded-xl border border-primary/10 p-5 hover:border-primary/30 transition">
          <p className="text-xs uppercase tracking-wide text-muted">Interact</p>
          <h3 className="mt-2 text-xl font-semibold">AI Mentor</h3>
          <p className="mt-2 text-sm text-muted">Ask career and learning questions with RAG answers.</p>
        </Link>
        <Link href="/learning-path" className="rounded-xl border border-primary/10 p-5 hover:border-primary/30 transition">
          <p className="text-xs uppercase tracking-wide text-muted">Plan</p>
          <h3 className="mt-2 text-xl font-semibold">Learning Paths</h3>
          <p className="mt-2 text-sm text-muted">Track progress on structured skill development paths.</p>
        </Link>
      </div>
    </div>
  );
}
