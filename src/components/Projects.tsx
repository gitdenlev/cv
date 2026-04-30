import { ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  summary: string;
  type: string;
  role: string;
  contributions: string[];
  challenge: string;
  result: string;
  tech: string[];
  github?: string;
  demo?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Baza Cloud Storage",
    summary:
      "A Google Drive-like storage platform built with MinIO and metadata-based file management.",
    type: "Pet Project",
    role: "Fullstack Developer",
    contributions: [
      "Designed the architecture and developed the project end-to-end.",
      "Separated file storage from PostgreSQL metadata using PrismaORM.",
      "Implemented secure access with pre-signed URLs and chunk-based file uploads.",
    ],
    challenge:
      "Integrating MinIO in a way that kept large file uploads manageable and access control secure.",
    result:
      "Built a centralized storage experience with convenient UX and a scalable structure for unstructured data.",
    tech: [
      "NestJS",
      "MinIO",
      "PrismaORM",
      "PostgreSQL",
      "Next.js",
      "TailwindCSS",
      "Docker",
    ],
  },
  {
    title: "Healink",
    summary:
      "A commercial CRM system for a clinic in the United States, created for administrators and doctors.",
    type: "Commercial Project",
    role: "Fullstack Developer in a team",
    contributions: [
      "Worked on frontend components and contributed to part of the backend implementation.",
      "Improved data fetching with TanStack Query and caching strategies.",
      "Contributed to analytics functionality for clinic and hospital workflows.",
    ],
    challenge:
      "Working with a microservice architecture and setting up TCP communication between services.",
    result:
      "Helped deliver a more convenient admin and doctor workflow with optimized requests and useful analytics views.",
    tech: [
      "NestJS",
      "TypeORM",
      "Next.js",
      "TailwindCSS",
      "Docker",
      "Microservices",
      "TCP",
    ],
  },
  {
    title: "Health360",
    summary:
      "A commercial mental health platform helping Ukrainians find psychologists by needs and book consultations.",
    type: "Commercial Project",
    role: "Frontend Developer in a team",
    contributions: [
      "Built interactive user-facing pages and reusable booking-related UI components.",
      "Collaborated with backend engineers on API integrations and feature delivery.",
      "Integrated supporting services needed for appointment and consultation flows.",
      "Worked closely with QA, backend engineers, and PM to ship stable releases.",
    ],
    challenge:
      "Implementing appointment booking with calendar interactions and accurate timezone handling.",
    result:
      "Contributed to a fast-growing product with strong user adoption, search visibility, and new subscription-based psychologist services.",
    tech: ["Nuxt.js", "TypeScript", "TailwindCSS", "Pinia"],
  },
  {
    title: "Website Scrapper",
    summary:
      "A product search and comparison platform for top Ukrainian marketplaces, inspired by services like eKatalog.",
    type: "Pet Project",
    role: "Fullstack Developer",
    contributions: [
      "Built the application independently from scraping logic to frontend presentation.",
      "Implemented sorting and filtering across five product categories.",
      "Worked with Cheerio, Puppeteer, caching, and API-connected frontend flows.",
    ],
    challenge:
      "Extracting and normalizing product data from multiple sources with different markup and page structure.",
    result:
      "Created a searchable comparison experience with practical filtering and category-based browsing.",
    tech: [
      "NestJS",
      "PrismaORM",
      "Next.js",
      "Docker",
      "Nest Cache",
      "TanStack Query",
      "TailwindCSS",
    ],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className="panel card-hover flex h-full flex-col p-6"
      data-aos="fade-up"
      data-aos-delay={index * 80}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-[color:var(--text-tertiary)]">
            0{index + 1}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[color:var(--text-primary)]">
            {project.title}
          </h3>
        </div>

        {(project.github || project.demo) && (
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`${project.title} GitHub`}
              >
                <Github size={15} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`${project.title} demo`}
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="space-y-3 text-sm leading-relaxed text-[color:var(--text-secondary)]">
        <p>
          <span className="font-medium text-[color:var(--text-primary)]">
            Overview:
          </span>{" "}
          {project.summary}
        </p>
        <p>
          <span className="font-medium text-[color:var(--text-primary)]">
            Type:
          </span>{" "}
          {project.type}
        </p>
        <p>
          <span className="font-medium text-[color:var(--text-primary)]">
            Role:
          </span>{" "}
          {project.role}
        </p>
        <p>
          <span className="font-medium text-[color:var(--text-primary)]">
            Challenge:
          </span>{" "}
          {project.challenge}
        </p>
        <p>
          <span className="font-medium text-[color:var(--text-primary)]">
            Result:
          </span>{" "}
          {project.result}
        </p>
        <ul className="space-y-2 pt-1 ml-4">
          {project.contributions.map((item) => (
            <li key={item} className="list-disc">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-wrap">
      <div className="container-xl">
        <div className="section-head" data-aos="fade-up">
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-subtitle">
            A few examples of the kinds of products and engineering problems I
            have worked on in practice.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
