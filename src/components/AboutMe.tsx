import {
  FaAws,
  FaDocker,
  FaPython,
  FaLinux,
  FaServer,
  FaChartLine,
  FaBrain,
  FaPlug,
  FaRobot,
  FaSync,
  FaBolt,
  FaKey,
  FaProjectDiagram,
} from "react-icons/fa";
import {
  SiKubernetes,
  SiOpenstack,
  SiAnsible,
  SiGitlab,
  SiArgo,
  SiPrometheus,
  SiGrafana,
  SiDjango,
  SiHelm,
  SiCeph,
  SiFlux,
  SiElasticsearch,
  SiTerraform,
} from "react-icons/si";

export const AboutMe = () => {
  const skillCategories = [
    {
      name: "Cloud, Orchestration & Storage",
      skills: [
        {
          name: "Kubernetes (EKS, Kubespray)",
          level: "Expert",
          icon: <SiKubernetes className="text-blue-500" />,
        },
        {
          name: "AWS",
          level: "Expert",
          icon: <FaAws className="text-orange-500" />,
        },
        {
          name: "OpenStack",
          level: "Expert",
          icon: <SiOpenstack className="text-red-500" />,
        },
        {
          name: "Docker",
          level: "Expert",
          icon: <FaDocker className="text-blue-500" />,
        },
        {
          name: "Ceph",
          level: "Expert",
          icon: <SiCeph className="text-blue-500" />,
        },
        {
          name: "Helm",
          level: "Expert",
          icon: <SiHelm className="text-teal-500" />,
        },
        {
          name: "Linux",
          level: "Expert",
          icon: <FaLinux className="text-yellow-500" />,
        },
      ],
    },
    {
      name: "GitOps, IaC & Platform Security",
      skills: [
        {
          name: "Terraform",
          level: "Expert",
          icon: <SiTerraform className="text-purple-600" />,
        },
        {
          name: "Ansible",
          level: "Expert",
          icon: <SiAnsible className="text-red-500" />,
        },
        {
          name: "GitLab CI/CD",
          level: "Expert",
          icon: <SiGitlab className="text-orange-500" />,
        },
        {
          name: "ArgoCD",
          level: "Expert",
          icon: <SiArgo className="text-blue-500" />,
        },
        {
          name: "FluxCD",
          level: "Expert",
          icon: <SiFlux className="text-amber-500" />,
        },
        {
          name: "GitOps",
          level: "Expert",
          icon: <FaSync className="text-blue-500" />,
        },
        {
          name: "PKI",
          level: "Expert",
          icon: <FaKey className="text-green-500" />,
        },
      ],
    },
    {
      name: "Observability & Reliability",
      skills: [
        {
          name: "Prometheus",
          level: "Expert",
          icon: <SiPrometheus className="text-orange-500" />,
        },
        {
          name: "VictoriaMetrics",
          level: "Expert",
          icon: <FaChartLine className="text-blue-500" />,
        },
        {
          name: "Grafana",
          level: "Expert",
          icon: <SiGrafana className="text-orange-500" />,
        },
        {
          name: "OpenTelemetry",
          level: "Advanced",
          icon: <FaBolt className="text-purple-500" />,
        },
        {
          name: "HAProxy",
          level: "Expert",
          icon: <FaServer className="text-blue-500" />,
        },
        {
          name: "Elasticsearch",
          level: "Expert",
          icon: <SiElasticsearch className="text-amber-500" />,
        },
      ],
    },
    {
      name: "AI / LLM Infrastructure & Backend",
      skills: [
        {
          name: "Python",
          level: "Expert",
          icon: <FaPython className="text-blue-500" />,
        },
        {
          name: "Django / DRF",
          level: "Expert",
          icon: <SiDjango className="text-green-600" />,
        },
        {
          name: "LangGraph",
          level: "Expert",
          icon: <FaProjectDiagram className="text-amber-600" />,
        },
        {
          name: "MCP",
          level: "Expert",
          icon: <FaPlug className="text-orange-500" />,
        },
        {
          name: "RAG",
          level: "Expert",
          icon: <FaBrain className="text-purple-500" />,
        },
        {
          name: "vLLM",
          level: "Advanced",
          icon: <FaBolt className="text-blue-500" />,
        },
        {
          name: "MLflow",
          level: "Advanced",
          icon: <FaRobot className="text-purple-500" />,
        },
      ],
    },
  ];

  const highlights = [
    {
      label: "AI & Agentic Infrastructure",
      description:
        "Built an AI-assisted Kubernetes root-cause analysis platform (Jamasp) across 3 clusters (500+ nodes) using Python, FastAPI, LangGraph, MCP, RAG, vLLM, and OpenTelemetry, backed by a 2,000-incident CI regression evaluation gate.",
    },
    {
      label: "Kubernetes & Bare-Metal Scale",
      description:
        "Provisioned and operated production Kubernetes clusters across 500+ bare-metal servers using Kubespray, Ansible, and Bash.",
    },
    {
      label: "CI/CD & GitOps",
      description:
        "Implemented GitLab CI and ArgoCD release workflows for 80+ services, cutting deployment time under 5 minutes.",
    },
    {
      label: "Cloud & Distributed Storage",
      description:
        "Architected and operated OpenStack private clouds across 8 compute nodes backed by ~1 PB of Ceph storage.",
    },
    {
      label: "Reliability & Observability",
      description:
        "Established SLO-based alerting, layered observability, and incident management practices, reducing MTTR from 4 hours to 1 hour.",
    },
    {
      label: "Platform Automation",
      description:
        "Built Python services and bidirectional webhook integrations (including Gerrit–Jira automation) to eliminate manual operational bottlenecks.",
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200 dark:border-green-700";
      case "Advanced":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-200 dark:border-blue-700";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-200 dark:border-yellow-700";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-600";
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          About Me
        </h1>
      </section>

      <section className="mb-12">
        <div className="space-y-6 text-justify">
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-8 hyphens-auto">
            I’m a Senior Site Reliability, Platform, and AI Infrastructure Engineer with 10+ years of experience designing, automating, and operating resilient production systems across bare-metal environments, private clouds, and Kubernetes platforms—now applying that systems engineering background to LLM inference and agentic infrastructure.
          </p>

          <div className="text-left">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
              Key Impact
            </h2>
            <ol className="relative border-l border-gray-200 dark:border-gray-700 space-y-8 ml-2">
              {highlights.map((highlight, index) => (
                <li key={index} className="relative ml-6">
                  <span className="absolute -left-[1.875rem] top-2 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-white dark:ring-gray-900" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {highlight.label}
                  </h3>
                  <p className="mt-1 text-base text-gray-600 dark:text-gray-300 leading-7">
                    {highlight.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
          Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-3 py-2 rounded-full text-sm font-medium border flex items-center gap-2 ${getLevelColor(
                      skill.level
                    )}`}
                  >
                    <span className="text-base">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
