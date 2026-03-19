"use client";

import { useState } from "react";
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

const trends = [
  {
    id: 1,
    title: "Generative AI & Large Language Models",
    category: "AI/ML",
    growth: 340,
    popularity: 98,
    description:
      "LLMs like GPT-5 and Llama 3 are revolutionizing how we interact with technology. Courses related to building, fine-tuning, and deploying LLMs are seeing unprecedented demand.",
    skills: ["Python", "PyTorch", "Transformers", "LangChain", "MLOps"],
    timeframe: "6 months",
    sources: ["Coursera", "Udemy", "LinkedIn Jobs"],
  },
  {
    id: 2,
    title: "AI Agents & Autonomous Systems",
    category: "AI/ML",
    growth: 280,
    popularity: 94,
    description:
      "Multi-agent frameworks like AutoGen, CrewAI, and LangChain Agents are enabling autonomous AI workflows. Demand for agent engineers is skyrocketing.",
    skills: ["LangChain", "AutoGen", "CrewAI", "Python", "API Design"],
    timeframe: "3 months",
    sources: ["GitHub Trending", "Job Portals", "Research Papers"],
  },
  {
    id: 3,
    title: "RAG (Retrieval-Augmented Generation)",
    category: "AI/ML",
    growth: 210,
    popularity: 91,
    description:
      "RAG systems that combine vector databases with LLMs for grounded, factual responses are becoming essential in enterprise AI.",
    skills: ["ChromaDB", "Pinecone", "LangChain", "Embeddings", "Python"],
    timeframe: "4 months",
    sources: ["Tech Blogs", "Coursera", "Company Postings"],
  },
  {
    id: 4,
    title: "Edge Computing & IoT Intelligence",
    category: "Cloud",
    growth: 145,
    popularity: 78,
    description:
      "Processing data at the edge is becoming crucial for real-time applications. IoT and edge-native architectures are growing rapidly.",
    skills: ["AWS IoT", "TensorFlow Lite", "Docker", "Kubernetes", "MQTT"],
    timeframe: "6 months",
    sources: ["AWS Blog", "IEEE", "edX"],
  },
  {
    id: 5,
    title: "Full-Stack AI Applications",
    category: "Web Dev",
    growth: 175,
    popularity: 85,
    description:
      "Building end-to-end AI-powered web apps using Next.js, FastAPI, and LLM APIs is a hot skill in the market.",
    skills: ["Next.js", "React", "FastAPI", "OpenAI API", "Tailwind CSS"],
    timeframe: "3 months",
    sources: ["Vercel Blog", "Udemy", "Stack Overflow"],
  },
  {
    id: 6,
    title: "Data Engineering & Modern Data Stack",
    category: "Data Science",
    growth: 155,
    popularity: 82,
    description:
      "Modern data platforms using dbt, Snowflake, and Apache Spark are reshaping how organizations handle data.",
    skills: ["dbt", "Snowflake", "Apache Spark", "SQL", "Airflow"],
    timeframe: "5 months",
    sources: ["Medium", "Data Council", "LinkedIn"],
  },
  {
    id: 7,
    title: "Zero Trust Security Architecture",
    category: "Cybersecurity",
    growth: 130,
    popularity: 76,
    description:
      "With increasing cyber threats, zero trust models are being adopted enterprise-wide. Security certifications are in high demand.",
    skills: [
      "Identity Management",
      "Network Security",
      "SIEM",
      "Python",
      "Cloud Security",
    ],
    timeframe: "6 months",
    sources: ["NIST", "Gartner", "Cybersecurity Ventures"],
  },
  {
    id: 8,
    title: "Cross-Platform Mobile with Flutter",
    category: "Mobile",
    growth: 95,
    popularity: 70,
    description:
      "Flutter continues to grow as the preferred cross-platform framework for building beautiful native apps from a single codebase.",
    skills: ["Dart", "Flutter", "Firebase", "REST APIs", "State Management"],
    timeframe: "4 months",
    sources: ["Flutter Dev", "Google I/O", "Udemy"],
  },
];

export default function TrendsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"growth" | "popularity">("growth");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = trends
    .filter(
      (t) =>
        (selectedCategory === "All" || t.category === selectedCategory) &&
        (searchQuery === "" ||
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.skills.some((s) =>
            s.toLowerCase().includes(searchQuery.toLowerCase()),
          )),
    )
    .sort((a, b) => b[sortBy] - a[sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Trend <span className="text-primary-light">Explorer</span>
        </h1>
        <p className="text-muted">
          Discover emerging educational trends powered by real-time data from
          learning platforms and job markets.
        </p>
      </div>

      {/* Search & Filters */}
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
            <TrendingUp className="w-4 h-4" />
            Growth
          </button>
          <button
            onClick={() => setSortBy("popularity")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm transition-colors ${
              sortBy === "popularity"
                ? "bg-primary/20 text-primary-light border border-primary/30"
                : "bg-surface border border-primary/10 text-muted hover:text-foreground"
            }`}
          >
            <Flame className="w-4 h-4" />
            Popularity
          </button>
        </div>
      </div>

      {/* Category Filters */}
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

      {/* Trend Cards */}
      <div className="space-y-4">
        {filtered.map((trend) => (
          <div
            key={trend.id}
            className="gradient-card rounded-xl border border-primary/10 overflow-hidden"
          >
            <div
              className="p-5 cursor-pointer"
              onClick={() =>
                setExpandedId(expandedId === trend.id ? null : trend.id)
              }
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-lg">{trend.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary-light border border-primary/20">
                      {trend.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1 text-success">
                      <ArrowUp className="w-3 h-3" />+{trend.growth}% growth
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame className="w-3 h-3 text-warning" />
                      {trend.popularity}/100 popularity
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {trend.timeframe}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-muted transition-transform ${
                    expandedId === trend.id ? "rotate-180" : ""
                  }`}
                />
              </div>
            </div>

            {expandedId === trend.id && (
              <div className="overflow-hidden">
                <div className="px-5 pb-5 pt-1 border-t border-primary/10">
                  <p className="text-sm text-muted mb-4">{trend.description}</p>
                  <div className="mb-3">
                    <span className="text-xs text-muted uppercase tracking-wide">
                      Key Skills
                    </span>
                    <div className="flex flex-wrap gap-2 mt-1.5">
                      {trend.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-2.5 py-1 rounded-lg bg-primary/10 text-primary-light border border-primary/15"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-muted uppercase tracking-wide">
                      Data Sources
                    </span>
                    <div className="flex flex-wrap gap-2 mt-1.5">
                      {trend.sources.map((src) => (
                        <span
                          key={src}
                          className="text-xs px-2.5 py-1 rounded-lg bg-surface-light/50 text-muted flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {src}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No trends found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
