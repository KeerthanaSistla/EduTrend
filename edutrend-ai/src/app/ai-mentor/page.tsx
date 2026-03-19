"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import {
  Send,
  Bot,
  User,
  Sparkles,
  BookOpen,
  TrendingUp,
  Lightbulb,
  RotateCcw,
} from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestedPrompts = [
  {
    icon: TrendingUp,
    text: "What are the top trending skills in AI for 2026?",
  },
  {
    icon: BookOpen,
    text: "Create a 3-month learning plan for full-stack development",
  },
  {
    icon: Lightbulb,
    text: "Which career path has the highest growth potential?",
  },
  {
    icon: Sparkles,
    text: "Compare data science vs AI engineering career paths",
  },
];

const aiResponses: Record<string, string> = {
  default: `Great question! Let me analyze the latest data to give you an informed answer.

Based on our analysis of **50,000+ data points** from major learning platforms and job portals:

**Key Insights:**
- 🚀 **AI/ML skills** continue to dominate with 340% growth in demand
- 📊 Skills in **RAG systems** and **AI Agents** are the fastest-growing niches
- 💼 Companies are increasingly looking for professionals who can build end-to-end AI applications

**Recommended Action:**
1. Start with Python fundamentals if you haven't already
2. Learn a key AI framework (PyTorch or TensorFlow)
3. Build projects using LangChain and RAG architectures
4. Deploy real applications to build your portfolio

Would you like me to create a personalized learning path based on your current skills?`,

  trending: `Based on real-time analysis of global learning platforms and job markets, here are the **top trending AI skills for 2026**:

**🔥 Hottest Skills:**
1. **Generative AI & LLMs** — +340% growth, 98/100 demand score
2. **AI Agents (AutoGen, CrewAI)** — +280% growth, building autonomous systems
3. **RAG Systems** — +210% growth, essential for enterprise AI
4. **Prompt Engineering** — +195% growth, optimizing AI interactions
5. **MLOps & Model Deployment** — +165% growth, taking models to production

**💡 Emerging Skills to Watch:**
- Multi-modal AI (text + image + audio)
- AI Safety & Alignment
- Federated Learning
- Neuromorphic Computing

**📈 Salary Impact:**
AI engineers with RAG/Agent skills command **25-40% premium** over traditional ML roles.

Want me to build a personalized roadmap for any of these skills?`,

  learning: `Here's your personalized **3-Month Full-Stack Development Plan**:

**📅 Month 1: Frontend Mastery**
- Week 1-2: React fundamentals & hooks
- Week 3: Next.js App Router & SSR
- Week 4: Tailwind CSS & responsive design
- 🎯 Project: Build a personal portfolio site

**📅 Month 2: Backend & Databases**
- Week 1-2: Node.js + Express OR Python FastAPI
- Week 3: PostgreSQL + MongoDB basics
- Week 4: REST API design & authentication
- 🎯 Project: Build a full CRUD API with auth

**📅 Month 3: AI Integration & Deployment**
- Week 1: OpenAI/LLM API integration
- Week 2: Building AI-powered features
- Week 3: Docker, CI/CD, cloud deployment
- Week 4: Portfolio project completion
- 🎯 Project: Full-stack AI app (e.g., AI study assistant)

**Recommended Resources:**
- 📚 freeCodeCamp, Udemy, Frontend Masters
- 🛠️ Practice on: LeetCode, GitHub, Vercel

Shall I dive deeper into any specific week?`,

  career: `Let me compare the **growth potential** across top tech career paths:

**🏆 Highest Growth Potential (2024-2028):**

| Career Path | Growth Rate | Avg Salary | Demand Score |
|---|---|---|---|
| AI/ML Engineer | 🟢 +45% | $155K | 98/100 |
| Data Engineer | 🟢 +38% | $140K | 92/100 |
| Cloud Architect | 🟢 +32% | $165K | 88/100 |
| Cybersecurity | 🟢 +30% | $145K | 85/100 |
| Full-Stack Dev | 🟡 +18% | $130K | 80/100 |

**Key Takeaways:**
- 🚀 **AI/ML Engineering** leads in growth AND demand
- 💰 **Cloud Architecture** offers the highest average salary
- 🔒 **Cybersecurity** has the most stable long-term demand
- 🌐 **Full-Stack** is saturating but AI-augmented roles are booming

**My Recommendation:** Consider a hybrid path combining **full-stack development with AI integration** — these "AI-augmented developers" are in extremely high demand and can command top-tier salaries.

Want me to create a learning path for any of these careers?`,

  compare: `Great question! Here's a detailed comparison of **Data Science vs AI Engineering**:

**📊 Data Science:**
- Focus: Analyzing data, statistical modeling, insights
- Key Skills: Python, SQL, Pandas, Matplotlib, Scikit-learn
- Day-to-day: EDA, A/B testing, dashboards, predictive models
- Avg Salary: $130K-150K
- Growth: +25% (stable)
- Best for: People who love statistics & business insights

**🤖 AI Engineering:**
- Focus: Building AI systems, deploying models, AI infrastructure
- Key Skills: PyTorch, LangChain, MLOps, Kubernetes, RAG
- Day-to-day: Training models, building pipelines, AI applications
- Avg Salary: $150K-185K
- Growth: +45% (explosive)
- Best for: People who love building & engineering systems

**🔑 Key Differences:**
| Aspect | Data Science | AI Engineering |
|---|---|---|
| Math Required | 🟢 Very High | 🟡 Moderate-High |
| Coding Required | 🟡 Moderate | 🟢 Very High |
| Business Skills | 🟢 Critical | 🟡 Helpful |
| ML Depth | 🟡 Moderate | 🟢 Very Deep |

**Verdict:** If you prefer **building products**, go AI Engineering. If you prefer **extracting insights**, go Data Science. The highest-paid professionals often combine both.

Shall I create a personalized path based on your preference?`,
  blockchain: `Blockchain demand remains strong for token economies, smart contracts, and blockchain infrastructure. In 2026, companies are hiring for:

- Smart contract developers (Solidity/Rust)
- Layer 1/2 infrastructure engineers
- Web3 data analysts and security auditors

For real growth and adoption, combine Web3 fundamentals with AI integration (e.g., tokenized AI pipelines) and keep practicing security-first development.`,
};

function getAIResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  if (
    lower.includes("blockchain") ||
    lower.includes("web3") ||
    lower.includes("smart contract")
  )
    return aiResponses.blockchain;
  if (
    lower.includes("trending") ||
    lower.includes("top") ||
    lower.includes("skill")
  )
    return aiResponses.trending;
  if (
    lower.includes("learning plan") ||
    lower.includes("roadmap") ||
    lower.includes("3-month") ||
    lower.includes("full-stack")
  )
    return aiResponses.learning;
  if (
    lower.includes("career") ||
    lower.includes("growth potential") ||
    lower.includes("highest")
  )
    return aiResponses.career;
  if (
    lower.includes("growth") ||
    lower.includes("popularity") ||
    lower.includes("demand")
  )
    return (`Great question! For growth and popularity trends, focus on AI agents, RAG, and blockchain integration.

1) Growth: AI/ML, RAG, AI Agents, and data engineering show the strongest growth rates.
2) Popularity: LLM apps, cloud-native AI, and low-code AI tools have the highest adoption.

Action: Pick one high-growth skill and execute a project that combines trends (e.g. AI + blockchain + automation).`);
  if (
    lower.includes("compare") ||
    lower.includes("vs") ||
    lower.includes("data science")
  )
    return aiResponses.compare;
  return aiResponses.default;
}

export default function AIMentorPage() {
  const initialTimestamp = useMemo(() => new Date(), []);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      content:
        "Hello! I'm your **EduTrend AI Mentor**, powered by RAG and real-time educational data. I can help you with:\n\n- 📈 **Trending skills** and career insights\n- 📚 **Personalized learning plans**\n- 🎯 **Career path guidance**\n- 💡 **Skill gap analysis**\n\nWhat would you like to explore today?",
      timestamp: initialTimestamp,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text?: string) => {
    const message = text || input.trim();
    if (!message) return;

    const userMsg: Message = {
      id: messages.length,
      role: "user",
      content: message,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Call backend RAG endpoint
    const getAssistantResponse = async () => {
      try {
        const res = await fetch("/api/mentor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: message }),
        });
        if (res.ok) {
          const data = await res.json();
          return data.answer;
        }
      } catch (err) {
        console.error("mentor API error", err);
      }
      return getAIResponse(message);
    };

    getAssistantResponse().then((answer) => {
      const aiMsg: Message = {
        id: messages.length + 1,
        role: "assistant",
        content: answer,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    });
  };

  const handleReset = () => {
    setMessages([
      {
        id: 0,
        role: "assistant",
        content:
          "Hello! I'm your **EduTrend AI Mentor**. How can I help you today?",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col"
      style={{ height: "calc(100vh - 4rem)" }}
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bot className="w-7 h-7 text-primary-light" />
            AI <span className="text-primary-light">Mentor</span>
          </h1>
          <p className="text-sm text-muted">
            Powered by RAG • Real-time educational intelligence
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-muted hover:text-foreground bg-surface border border-primary/10 hover:border-primary/20 transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          New Chat
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto rounded-xl border border-primary/10 bg-surface/30 p-4 space-y-4 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === "assistant" ? "bg-primary/15" : "bg-surface-light"
              }`}
            >
              {msg.role === "assistant" ? (
                <Bot className="w-4 h-4 text-primary-light" />
              ) : (
                <User className="w-4 h-4 text-muted" />
              )}
            </div>
            <div
              className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "assistant"
                  ? "gradient-card border border-primary/10"
                  : "bg-primary/15 border border-primary/20"
              }`}
            >
              <div
                className="whitespace-pre-wrap"
                dangerouslySetInnerHTML={{
                  __html: msg.content
                    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                    .replace(/\n/g, "<br/>"),
                }}
              />
              <div
                className="text-[10px] text-muted mt-2"
                suppressHydrationWarning
              >
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary-light" />
            </div>
            <div className="gradient-card border border-primary/10 rounded-xl px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" />
                <span
                  className="w-2 h-2 bg-primary/50 rounded-full animate-bounce"
                  style={{ animationDelay: "0.15s" }}
                />
                <span
                  className="w-2 h-2 bg-primary/50 rounded-full animate-bounce"
                  style={{ animationDelay: "0.3s" }}
                />
              </div>
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Suggested Prompts */}
      {messages.length <= 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt.text}
              onClick={() => handleSend(prompt.text)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-sm bg-surface/50 border border-primary/10 hover:border-primary/25 text-muted hover:text-foreground transition-all"
            >
              <prompt.icon className="w-4 h-4 text-primary shrink-0" />
              {prompt.text}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
          placeholder="Ask about trends, skills, career paths, or learning plans..."
          className="flex-1 px-4 py-3 rounded-xl bg-surface border border-primary/10 text-foreground placeholder-muted focus:outline-none focus:border-primary/40 transition-colors"
          disabled={isTyping}
        />
        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || isTyping}
          className="px-4 py-3 rounded-xl gradient-primary text-white hover:opacity-90 transition-opacity disabled:opacity-40"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
