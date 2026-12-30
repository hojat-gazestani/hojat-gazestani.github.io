import Link from "next/link";
import { FaProjectDiagram, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

type Project = {
  title: string;
  tech: string[];
  repoUrl: string;
  points: string[];
};

const projects: Project[] = [
  {
    title: "Jamasp — AI-Assisted Kubernetes Root Cause Analysis Platform",
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "MCP",
      "Kubernetes",
      "Elasticsearch",
      "VictoriaMetrics",
      "LLM",
    ],
    repoUrl: "https://github.com/hojat-gazestani/k8s-rca-agent",
    points: [
      "Built a multi-step agent workflow (plan → gather evidence → verify → diagnose) to investigate Kubernetes alerts across three clusters (500+ nodes), correlating metrics, logs, cluster state, and historical incidents.",
      "Exposed Kubernetes, VictoriaMetrics, and Elasticsearch to the agent as three MCP tools; logs are queried live, while RAG retrieves similar past incidents and runbooks.",
      "Curated an evaluation dataset of approximately 2,000 labeled incidents, derived from 20,000+ historical alerts, and integrated it into CI as a regression gate to assess root-cause accuracy after every prompt, model, or agent change.",
    ],
  },
  {
    title: "Homa — AI Job Search Agent",
    tech: ["Python", "LangGraph", "LLM", "vLLM", "Tavily"],
    repoUrl: "https://github.com/hojat-gazestani/ai-job-agent",
    points: [
      "Designed candidate/job matching around Kubernetes, SRE, DevOps, cloud, AI infrastructure, and agentic engineering requirements.",
      "Designed structured evaluation workflows to assess opportunities against technical experience, seniority, location, and career preferences, helping prioritize relevant positions.",
    ],
  },
  {
    title: "Blockchain Implementation",
    tech: ["Python", "LevelDB", "ECDSA", "Proof of Work"],
    repoUrl: "https://github.com/hojat-gazestani/Blockchain",
    points: [
      "Built a blockchain prototype implementing Proof-of-Work mining, SHA-256 block hashing, and chain integrity validation.",
      "Implemented digitally signed transactions using ECDSA on the SECP256k1 curve.",
      "Designed persistent block storage using LevelDB, including block retrieval and chain-tip tracking.",
    ],
  },
];

export const Projects = () => {
  return (
    <section className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex items-center mb-8">
        <FaProjectDiagram className="text-blue-600 mr-3" size={28} />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          SELECTED PROJECTS
        </h2>
      </div>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                {project.title}
              </h3>
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center whitespace-nowrap text-blue-600 dark:text-blue-400 hover:underline"
              >
                <FaGithub className="mr-2" />
                <span className="text-sm">GitHub repository</span>
                <FaExternalLinkAlt className="ml-1" size={12} />
              </Link>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((technology, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800"
                >
                  {technology}
                </span>
              ))}
            </div>

            <ul className="space-y-2 list-disc list-inside text-gray-600 dark:text-gray-300">
              {project.points.map((point, i) => (
                <li key={i} className="leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
