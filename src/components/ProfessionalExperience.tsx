import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

export const ProfessionalExperience = () => {
  const experiences = [
    {
      role: "Senior Site Reliability Engineer (Contract)",
      period: "Aug 2022 – Present",
      company: "Nethightech",
      website: "https://www.nethightech.com/",
      location: "Lisbon, Portugal",
      achievements: [
	"Created Chapar, a Python-based Gerrit–Jira integration with webhook-driven bidirectional synchronization, reflecting Gerrit changes in Jira and Jira issue updates in Gerrit. Enabled business stakeholders to participate in code approval workflows by translating Jira decisions into Gerrit review votes. Integrated an AI agent to generate non-technical summaries of code changes.",
	"Automated Kubernetes cluster provisioning across 500+ bare-metal servers using Kubespray and Bash.",
	"Introduced GitOps-based CI/CD using GitLab CI and ArgoCD for 80+ services, implementing versioned releases and Git-based rollback and reducing deployment time.",
	"Investigated elevated TCP retransmissions across the production network, collaborating with the network team to assess broadcast-domain limitations and potential segmentation improvements.",
        <>
          Created HAProxy training materials (
          <Link
            href="https://github.com/hojat-gazestani/kube-task"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            GitHub
          </Link>
          ,{" "}
          <Link
            href="https://www.youtube.com/channel/UCmYCnN9mmHEcSvfP6ytbnGA"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            YouTube
          </Link>
          ) boosting content delivery by 50%
        </>,
      ],
    },
    {
      role: "Cloud Infrastructure Engineer (OpenStack)",
      period: "Jun 2021 – Jul 2022",
      company: "ArcFava",
      website: "http://www.arcfava.com/",
      location: "Remote",
      achievements: [
	"Designed and operated a private cloud with OpenStack, backed by a three-node Ceph cluster for highly available object and block storage.",
	"Migrated Redis to a high-availability Sentinel setup, reducing failover time during node loss.",
	"Replaced a single-node RabbitMQ with a three-node cluster, removing a single point of failure in asynchronous processing.",
      ],
    },
    {
      role: "DevOps Engineer",
      period: "Apr 2020 - May 2021",
      company: "Mahsan",
      website: "https://mahsan.co/",
      location: "Tehran, Iran",
      achievements: [
	"Reduced CI pipeline execution time by restructuring and parallelizing the Python test stages.",
	"Automated NetBox–vCenter synchronization in Python, bringing 200+ additional endpoints under monitoring.",
	"Built SLA reporting for 50 production web services with Prometheus, Grafana, and Zabbix."
      ],
    },
    {
      role: "Systems Engineer",
      period: "Jul 2016 – Apr 2020",
      company: "Didehbannet",
      location: "Tehran, Iran",
      achievements: [
	"Secured a WAN spanning 85+ cities (Juniper, FortiGate) and hardened 30+ Cisco switches with Layer 2 security controls.",
	"Helped build a two-site VMware disaster recovery environment using SRM, vCenter, Veeam, and EMC storage, supporting recovery of 100+ virtual machines.",
      ],
    },
  ];

  return (
    <section className="max-w-4xl mx-auto py-8 px-4">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Professional Experience
      </h2>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                {exp.role}
              </h3>
              <span className="text-gray-600 dark:text-gray-400">
                {exp.period}
              </span>
            </div>

            <div className="flex items-baseline mt-2 mb-4">
              <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300">
                {exp.company}
              </h4>
              {exp.website && (
                <Link
                  href={exp.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 dark:text-blue-400 hover:underline flex items-center"
                >
                  <span className="text-sm">Website</span>
                  <FaExternalLinkAlt className="ml-1" size={12} />
                </Link>
              )}
              <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">
                {exp.location}
              </span>
            </div>

            <ul className="space-y-2 list-disc list-inside text-gray-600 dark:text-gray-300">
              {exp.achievements.map((achievement, i) => (
                <li key={i} className="leading-relaxed">
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
