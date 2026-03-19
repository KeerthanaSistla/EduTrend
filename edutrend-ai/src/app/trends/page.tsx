"use client";

import { useEffect, useState } from "react";
import {
  TrendingUp,
  Search,
  Filter,
  ArrowUp,
  Clock,
  Flame,
  ExternalLink,
  ChevronDown,
} from "lucide-react";

interface Trend {
  id: number;
  title: string;
  category: string;
  growth: number;
  popularity: number;
  description: string;
  skills: string[];
  timeframe: string;
  sources: string[];
  learningPath?: string;
}

const categories = [
  "All",
  "AI/ML",
  "Web Dev",
  "Data Science",
  "Cloud",
  "Cybersecurity",
  "Mobile",
  "Blockchain",
];

const initialTrends: Trend[] = [
  {
    id: 1,
    title: "Generative AI & Large Language Models",
    category: "AI/ML",
    growth: 340,
    popularity: 98,
    description:
      "LLMs are transforming how products and workflows are built; AI skills continue to lead demand.",
    skills: ["Python", "PyTorch", "Transformers", "LangChain", "MLOps"],
    timeframe: "6 months",
    sources: ["Coursera", "Udemy", "LinkedIn Jobs"],
    learningPath: "ai-ml",
  },
  {
    id: 2,
    title: "Blockchain & Web3 Developer",
    category: "Blockchain",
    growth: 172,
    popularity: 84,
    description:
      "Blockchain and smart contracts remain a high-impact trend when combined with AI and security engineering.",
    skills: ["Solidity", "Rust", "Smart Contracts", "Web3.js", "Security"],
    timeframe: "4 months",
    sources: ["GitHub", "CoinDesk", "Developer Docs"],
    learningPath: "ai-ml",
  },
  {
    id: 3,
    title: "Data Engineering & Modern Data Stack",
    category: "Data Science",
    growth: 155,
    popularity: 92,
    description:
      "Data engineering and modern analytics pipelines are high-demand skills for enterprise AI.",
    skills: ["SQL", "dbt", "Airflow", "Snowflake", "Python"],
    timeframe: "5 months",
    sources: ["Medium", "Data Council", "LinkedIn"],
    learningPath: "data",
  },
  {
    id: 4,
    title: "Full-Stack AI Applications",
    category: "Web Dev",
    growth: 175,
    popularity: 85,
    description:
      "Building AI-powered web applications end-to-end is an essential modern skill set.",
    skills: ["Next.js", "React", "FastAPI", "OpenAI API", "Tailwind CSS"],
    timeframe: "3 months",
    sources: ["Vercel Blog", "Udemy", "Stack Overflow"],
    learningPath: "fullstack",
  },
  {
    id: 5,
    title: "Cloud & DevOps Automation",
    category: "Cloud",
    growth: 148,
    popularity: 81,
    description:
      "Cloud automation, CI/CD pipelines, and infrastructure as code continue to grow across startups and enterprises.",
    skills: ["Docker", "Kubernetes", "Terraform", "AWS", "CI/CD"],
    timeframe: "5 months",
    sources: ["AWS Blog", "HashiCorp", "DevOps.com"],
    learningPath: "cloud",
  },
  {
    id: 6,
    title: "Zero Trust & Cloud Security",
    category: "Cybersecurity",
    growth: 130,
    popularity: 83,
    description:
      "Zero trust security and cloud incident response are top priorities for modern organizations.",
    skills: ["IAM", "SIEM", "Network Security", "Cloud Security", "Pen Testing"],
    timeframe: "6 months",
    sources: ["NIST", "Gartner", "SANS"],
    learningPath: "security",
  },
];

export default function TrendsPage() {
  const [trends, setTrends] = useState<Trend[]>(initialTrends);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"growth" | "popularity">("growth");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const r = await fetch("/api/trends");
        if (!r.ok) throw new Error(`Status ${r.status}`);
        const data = await r.json();
        if (Array.isArray(data)) setTrends(data);
      } catch (e) {
        console.error(e);
        setError("Could not load live trends; using sample trends.");
      }
    };
    fetchTrends();
  }, []);

  const filteredTrends = trends
    .filter((t) => selectedCategory === "All" || t.category === selectedCategory)
    .filter((t) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.skills.some((s) => s.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Trend <span className="text-primary-light">Explorer</span>
        </h1>
        <p className="text-muted">
          Discover emerging educational trends with real-time and curated insights.
        </p>
      </div>

      {error && <div className="mb-4 text-warning">{error}</div>}

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search trends, skills, or topics..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-primary/10 text-foreground placeholder-muted focus:outline-none focus:border-primary/40 transition-colors"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy("growth")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm transition-colors ${
              sortBy === "growth"
                ? "bg-primary/20 text-primary-light border border-primary/30"
                : "bg-surface border border-primary/10 text-muted hover:text-foreground"
            }`}
          >
            <TrendingUp className="w-4 h-4" /> Growth
          </button>
          <button
            onClick={() => setSortBy("popularity")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm transition-colors ${
              sortBy === "popularity"
                ? "bg-primary/20 text-primary-light border border-primary/30"
                : "bg-surface border border-primary/10 text-muted hover:text-foreground"
            }`}
          >
            <Flame className="w-4 h-4" /> Popularity
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <Filter className="w-4 h-4 text-muted mt-1.5" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              selectedCategory === cat
                ? "bg-primary/20 text-primary-light border border-primary/30"
                : "bg-surface/50 border border-primary/5 text-muted hover:text-foreground hover:border-primary/15"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredTrends.length === 0 ? (
          <div className="rounded-xl border border-primary/10 bg-surface p-6 text-center text-muted">
            No trends found.
          </div>
        ) : (
          filteredTrends.map((trend) => (
            <div key={trend.id} className="gradient-card rounded-xl border border-primary/10 overflow-hidden">
              <div className="p-5 cursor-pointer" onClick={() => setExpandedId(expandedId === trend.id ? null : trend.id)}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-lg">{trend.title}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary-light border border-primary/20">
                        {trend.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted">
                      <span className="flex items-center gap-1 text-success"><ArrowUp className="w-3 h-3" />+{trend.growth}% growth</span>
                      <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-warning" />{trend.popularity}/100 popularity</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{trend.timeframe}</span>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-muted transition-transform ${expandedId === trend.id ? "rotate-180" : ""}`} />
                </div>
              </div>
              {expandedId === trend.id && (
                <div className="overflow-hidden">
                  <div className="px-5 pb-5 pt-1 border-t border-primary/10">
                    <p className="text-sm text-muted mb-4">{trend.description}</p>
                    <div className="mb-3">
                      <span className="text-xs text-muted uppercase tracking-wide">Key Skills</span>
                      <div className="flex flex-wrap gap-2 mt-1.5">
                        {trend.skills.map((skill) => (
                          <span key={skill} className="text-xs px-2.5 py-1 rounded-lg bg-primary/10 text-primary-light border border-primary/15">{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs text-muted uppercase tracking-wide">Data Sources</span>
                      <div className="flex flex-wrap gap-2 mt-1.5">
                        {trend.sources.map((src) => (
                          <span key={src} className="text-xs px-2.5 py-1 rounded-lg bg-surface-light/50 text-muted flex items-center gap-1">
                            <ExternalLink className="w-3 h-3" />
                            {src}
                          </span>
                        ))}
                      </div>
                    </div>
                    {trend.learningPath && (
                      <div className="mt-3 text-sm">
                        <a
                          href={`/learning-path?path=${trend.learningPath}`}
                          className="text-primary-light hover:text-primary underline"
                        >
                          View recommended learning path
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
