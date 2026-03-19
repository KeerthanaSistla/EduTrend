"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Route,
  CheckCircle2,
  Circle,
  Clock,
  Star,
  ChevronRight,
  BookOpen,
  Code,
  Brain,
  Database,
  Cloud,
  Shield,
  Sparkles,
} from "lucide-react";

const paths = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning Engineer",
    icon: Brain,
    duration: "6-8 months",
    difficulty: "Advanced",
    rating: 4.9,
    learners: "12.5K",
    description:
      "Master the fundamentals through advanced techniques in AI/ML, from neural networks to deploying production systems.",
    color: "#06b6d4",
    modules: [
      {
        title: "Python & Math Foundations",
        status: "completed" as const,
        lessons: 12,
        hours: 15,
      },
      {
        title: "Machine Learning Fundamentals",
        status: "completed" as const,
        lessons: 18,
        hours: 24,
      },
      {
        title: "Deep Learning & Neural Nets",
        status: "current" as const,
        lessons: 15,
        hours: 22,
      },
      {
        title: "NLP & Large Language Models",
        status: "locked" as const,
        lessons: 14,
        hours: 20,
      },
      {
        title: "RAG & AI Agents",
        status: "locked" as const,
        lessons: 10,
        hours: 16,
      },
      {
        title: "MLOps & Deployment",
        status: "locked" as const,
        lessons: 8,
        hours: 12,
      },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack AI Developer",
    icon: Code,
    duration: "5-7 months",
    difficulty: "Intermediate",
    rating: 4.8,
    learners: "9.2K",
    description:
      "Learn to build end-to-end AI-powered web applications with modern frameworks and LLM integration.",
    color: "#22d3ee",
    modules: [
      {
        title: "HTML, CSS & JavaScript",
        status: "completed" as const,
        lessons: 14,
        hours: 18,
      },
      {
        title: "React & Next.js",
        status: "completed" as const,
        lessons: 16,
        hours: 22,
      },
      {
        title: "Node.js & FastAPI Backend",
        status: "current" as const,
        lessons: 12,
        hours: 18,
      },
      {
        title: "Database Design (SQL & NoSQL)",
        status: "locked" as const,
        lessons: 10,
        hours: 14,
      },
      {
        title: "LLM Integration & APIs",
        status: "locked" as const,
        lessons: 8,
        hours: 12,
      },
      {
        title: "Deployment & DevOps",
        status: "locked" as const,
        lessons: 6,
        hours: 10,
      },
    ],
  },
  {
    id: "data",
    title: "Data Science & Analytics",
    icon: Database,
    duration: "5-6 months",
    difficulty: "Intermediate",
    rating: 4.7,
    learners: "8.1K",
    description:
      "From data wrangling to advanced analytics and visualization—become a data-driven decision maker.",
    color: "#67e8f9",
    modules: [
      {
        title: "Statistics & Probability",
        status: "completed" as const,
        lessons: 10,
        hours: 14,
      },
      {
        title: "Python & Pandas for Data",
        status: "current" as const,
        lessons: 14,
        hours: 20,
      },
      {
        title: "Data Visualization with Plotly",
        status: "locked" as const,
        lessons: 8,
        hours: 12,
      },
      {
        title: "SQL & Data Warehousing",
        status: "locked" as const,
        lessons: 10,
        hours: 15,
      },
      {
        title: "Machine Learning for Analytics",
        status: "locked" as const,
        lessons: 12,
        hours: 18,
      },
      {
        title: "Business Intelligence Projects",
        status: "locked" as const,
        lessons: 6,
        hours: 10,
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps Engineer",
    icon: Cloud,
    duration: "4-6 months",
    difficulty: "Intermediate",
    rating: 4.6,
    learners: "7.3K",
    description:
      "Learn cloud-native architecture, containerization, CI/CD, and infrastructure as code.",
    color: "#0891b2",
    modules: [
      {
        title: "Linux & Networking Basics",
        status: "completed" as const,
        lessons: 10,
        hours: 14,
      },
      {
        title: "Docker & Containers",
        status: "current" as const,
        lessons: 8,
        hours: 12,
      },
      {
        title: "Kubernetes Orchestration",
        status: "locked" as const,
        lessons: 10,
        hours: 16,
      },
      {
        title: "AWS / Azure / GCP",
        status: "locked" as const,
        lessons: 14,
        hours: 22,
      },
      {
        title: "CI/CD Pipelines",
        status: "locked" as const,
        lessons: 6,
        hours: 10,
      },
      {
        title: "Infrastructure as Code",
        status: "locked" as const,
        lessons: 8,
        hours: 12,
      },
    ],
  },
  {
    id: "security",
    title: "Cybersecurity Specialist",
    icon: Shield,
    duration: "5-7 months",
    difficulty: "Advanced",
    rating: 4.7,
    learners: "5.8K",
    description:
      "Master cybersecurity fundamentals, ethical hacking, zero-trust architecture, and security operations.",
    color: "#164e63",
    modules: [
      {
        title: "Security Fundamentals",
        status: "completed" as const,
        lessons: 12,
        hours: 16,
      },
      {
        title: "Network Security",
        status: "current" as const,
        lessons: 10,
        hours: 14,
      },
      {
        title: "Ethical Hacking & Pentesting",
        status: "locked" as const,
        lessons: 14,
        hours: 22,
      },
      {
        title: "Cloud Security",
        status: "locked" as const,
        lessons: 8,
        hours: 12,
      },
      {
        title: "Incident Response & SIEM",
        status: "locked" as const,
        lessons: 10,
        hours: 16,
      },
      {
        title: "Zero Trust Architecture",
        status: "locked" as const,
        lessons: 6,
        hours: 10,
      },
    ],
  },
];

export default function LearningPathPage() {
  const searchParams = useSearchParams();
  const defaultPathId = searchParams.get("path");
  const defaultPath = paths.find((p) => p.id === defaultPathId) ?? paths[0];
  const [selectedPath, setSelectedPath] = useState(defaultPath);
  const [startedPaths, setStartedPaths] = useState<Record<string, boolean>>({
    [defaultPath.id]: true,
  });

  useEffect(() => {
    const pathParam = searchParams.get("path");
    if (pathParam) {
      const p = paths.find((item) => item.id === pathParam);
      if (p) setSelectedPath(p);
    }
  }, [searchParams]);

  const isStarted = startedPaths[selectedPath.id] ?? false;
  const completedCount = selectedPath.modules.filter(
    (m) => m.status === "completed",
  ).length;
  const progress = isStarted
    ? Math.round((completedCount / selectedPath.modules.length) * 100)
    : 0;

  const handleStartPath = (pathId: string) => {
    setStartedPaths((prev) => ({ ...prev, [pathId]: true }));
  };

  const navModule = (modTitle: string, status: string) => {
    if (status === "locked") return;
    window.alert(`Opening module: ${modTitle}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Learning <span className="text-primary-light">Paths</span>
        </h1>
        <p className="text-muted">
          AI-curated learning roadmaps aligned with industry demand. Track your
          progress and master in-demand skills.
        </p>
      </div>

      {/* AI Recommendation Badge */}
      <div className="mb-8 p-4 rounded-xl bg-primary/5 border border-primary/15 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5 text-primary-light" />
        </div>
        <div>
          <div className="text-sm font-medium text-primary-light">
            AI Recommendation
          </div>
          <div className="text-sm text-muted">
            Based on trending skills and your profile, we recommend the{" "}
            <span className="text-foreground font-medium">
              AI & Machine Learning Engineer
            </span>{" "}
            path. It aligns with the highest-growth skills in the job market.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Path List */}
        <div className="lg:col-span-1 space-y-3">
          {paths.map((path, i) => (
            <button
              key={path.id}
              onClick={() => setSelectedPath(path)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedPath.id === path.id
                  ? "gradient-card border-primary/30 glow-cyan"
                  : "bg-surface/50 border-primary/5 hover:border-primary/15"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${path.color}15` }}
                >
                  <path.icon
                    className="w-5 h-5"
                    style={{ color: path.color }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">
                    {path.title}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="flex items-center gap-0.5">
                      <Clock className="w-3 h-3" />
                      {path.duration}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-warning" />
                      {path.rating}
                    </span>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 text-muted transition-transform ${
                    selectedPath.id === path.id ? "text-primary-light" : ""
                  }`}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Path Details */}
        <div key={selectedPath.id} className="lg:col-span-2">
          <div className="gradient-card rounded-2xl border border-primary/10 p-6 mb-6">
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${selectedPath.color}15` }}
              >
                <selectedPath.icon
                  className="w-7 h-7"
                  style={{ color: selectedPath.color }}
                />
              </div>
              <div>
                <h2 className="text-xl font-bold">{selectedPath.title}</h2>
                <p className="text-sm text-muted mt-1">
                  {selectedPath.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-light/50 text-muted">
                <Clock className="w-4 h-4" /> {selectedPath.duration}
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-light/50 text-muted">
                <Star className="w-4 h-4 text-warning" /> {selectedPath.rating}{" "}
                rating
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-light/50 text-muted">
                <BookOpen className="w-4 h-4" /> {selectedPath.learners}{" "}
                learners
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-light/50 text-muted">
                <Route className="w-4 h-4" /> {selectedPath.difficulty}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2 gap-2">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-xs text-muted">
                {isStarted ? "Tracking started" : "Start path to track progress"}
              </span>
              <span className="text-sm text-primary-light">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-surface-light rounded-full overflow-hidden">
              <div
                className="h-full rounded-full gradient-primary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            {!isStarted && (
              <button
                className="mt-3 px-3 py-1.5 rounded-lg text-xs border border-primary/30 text-primary-light bg-primary/10"
                onClick={() => handleStartPath(selectedPath.id)}
              >
                Start this path to unlock module progress
              </button>
            )}
          </div>

          {/* Module List */}
          <div className="space-y-3">
            {selectedPath.modules.map((mod, i) => (
              <div
                key={mod.title}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  mod.status === "current"
                    ? "gradient-card border-primary/30 glow-cyan"
                    : mod.status === "completed"
                      ? "bg-surface/30 border-success/20"
                      : "bg-surface/20 border-primary/5 opacity-60"
                }`}
              >
                <div className="shrink-0">
                  {mod.status === "completed" ? (
                    <CheckCircle2 className="w-6 h-6 text-success" />
                  ) : mod.status === "current" ? (
                    <div className="w-6 h-6 rounded-full border-2 border-primary animate-pulse flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                    </div>
                  ) : (
                    <Circle className="w-6 h-6 text-muted/40" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{mod.title}</div>
                  <div className="text-xs text-muted">
                    {mod.lessons} lessons &middot; {mod.hours} hours
                  </div>
                </div>
                {mod.status === "current" && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-primary/20 text-primary-light">
                    In Progress
                  </span>
                )}
                {mod.status === "completed" && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-success/20 text-success">
                    Completed
                  </span>
                )}
                <button
                  onClick={() => navModule(mod.title, mod.status)}
                  disabled={!isStarted || mod.status === "locked"}
                  className={`text-xs px-2.5 py-1 rounded-lg transition ${
                    !isStarted || mod.status === "locked"
                      ? "bg-surface border border-primary/10 text-muted cursor-not-allowed"
                      : "bg-primary/10 text-primary-light border border-primary/20 hover:bg-primary/20"
                  }`}
                >
                  {mod.status === "locked" || !isStarted
                    ? "Start path to unlock"
                    : "Open module"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
