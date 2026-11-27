import {
  BriefcaseBusinessIcon,
  CodeXmlIcon,
  FlaskConicalIcon,
  UsersIcon,
} from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "options-technology",
    companyName: "Options Technology",
    companyWebsite: "https://www.options-it.com/",
    location: "New York, New York",
    locationType: "On-site",
    positions: [
      {
        id: "options-swe-intern-part-time",
        title: "Software Engineering Intern (Part-time), PrivateMind Platform",
        employmentPeriod: {
          start: "10.2026",
          end: "11.2026",
        },
        employmentType: "Part-time",
        icon: <CodeXmlIcon />,
        description: `- Built the bot platform: redesigned chat interface, a computer-use harness (screen vision + input control) for each bot's Linux box, and crons jittered across a 5-minute window so queued jobs don't spike GPU load.
- Built rolling context compression so single-thread bots keep conversational context past the model's context cutoff.
- Built an RDP connector so clients can natively attach their own Windows machines to [PrivateMind](https://www.privatemind.com/) workspaces.`,
        skills: ["Linux", "Computer Use", "LLM Agents", "RDP", "Cron"],
        isExpanded: true,
      },
      {
        id: "options-swe-intern",
        title: "Software Engineering Intern",
        employmentPeriod: {
          start: "06.2026",
          end: "08.2026",
        },
        employmentType: "Internship",
        icon: <CodeXmlIcon />,
        description: `- Built load management for the Rust LLM gateway on NVIDIA B200/B300 GPUs: token-budget admission control gated on engine memory pressure, priority scheduling so batch cannot starve chat, and per-key in-flight limits.
- Designed and shipped an OpenAI-compatible Batch API end to end (public API, async GPU worker, SQL schema, Python SDK, Helm): exactly-once billing verified under concurrency tests, ~7K lines of contract tests.
- Benchmarked LLMs with Poisson concurrency sweeps: TTFT, inter-token latency, and throughput at p50/p95/p99.
- Shipped a text-to-image model to production: GPU config, gateway routing, bounded concurrency, pricing, and UI.
- Built the content-safety layer (moderation API, chat gate, refusal taxonomy) and security fixes in auth and metering.
- Merged 133 PRs across 10 repos (TypeScript, Rust, SQL, Python, Helm); unified agent paths, cutting ~6K lines.`,
        skills: [
          "Linux",
          "Kubernetes",
          "OpenShift",
          "Helm",
          "vLLM",
          "SGLang",
          "GitHub Actions",
          "Rust",
          "TypeScript",
          "Python",
          "PostgreSQL",
        ],
        isExpanded: true,
      },
    ],
  },
  {
    id: "cornell",
    companyName: "Cornell University",
    companyWebsite: "https://www.cornell.edu",
    location: "Ithaca, New York",
    locationType: "On-site",
    positions: [
      {
        id: "cornell-genai",
        title: "Engineering Manager & ML Engineer, Generative AI at Cornell",
        employmentPeriod: {
          start: "10.2025",
          end: "05.2026",
        },
        employmentType: "Part-time",
        icon: <UsersIcon />,
        description: `- Led an 8-person team on full-stack development of an ESG risk monitoring platform for Investcorp ($60B+ AUM).
- Built a vendor due-diligence agentic data pipeline with fintech company QuickFi, reconciling vendor data from filings.`,
        skills: [
          "TypeScript",
          "Python",
          "Agentic Pipelines",
          "Engineering Management",
        ],
        isExpanded: true,
      },
      {
        id: "cornell-nlp",
        title: "AI Alignment Undergraduate Researcher, Cornell NLP Group",
        employmentPeriod: {
          start: "10.2025",
          end: "05.2026",
        },
        employmentType: "Part-time",
        icon: <FlaskConicalIcon />,
        description: `- Built the AI security evaluation pipeline behind "[Open Weight, Open Risk](https://www.aochongoliverli.com/open-weight-open-risk)" (co-author): 15 frontier open-weight LLMs across 800 WMDP-derived adversarial bio/chem requests, run locally on B200-class GPUs with vLLM and SGLang.
- Co-designed the training-free inception attack: a small uncensored 7B architect model pivots target reasoning, lifting compliance from ~10% to >95% in 5 iterations, exposing shallow alignment in open-weight reasoning models.`,
        skills: ["Python", "vLLM", "SGLang", "LLM Safety", "Evaluation"],
        isExpanded: true,
      },
    ],
  },
  {
    id: "hss",
    companyName: "Hospital for Special Surgery",
    companyWebsite: "https://www.hss.edu",
    location: "New York, New York",
    locationType: "On-site",
    positions: [
      {
        id: "hss-ml-intern",
        title: "Machine Learning Research Intern",
        employmentPeriod: {
          start: "06.2024",
          end: "08.2024",
        },
        employmentType: "Internship",
        icon: <BriefcaseBusinessIcon />,
        description: `- Analyzed immunological datasets with Dr. Amit Lakhanpal (Pandas, NumPy, scikit-learn, PyTorch, TensorFlow, VAEs, t-SNE) to extract rheumatoid arthritis signatures; fine-tuned neural networks, generated ESM embeddings.`,
        skills: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "ESM"],
      },
    ],
  },
]
