import { ExternalLink, Github } from "lucide-react";
import Tag from "./Tag";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";
import { statusLabels, statusColors } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <div className={cn("glass-card card-hover p-6 group", className)}>
      {/* Status badge */}
      <div className="flex items-center justify-between mb-4">
        <span
          className={cn(
            "px-2.5 py-0.5 text-xs font-medium rounded-full border",
            statusColors[project.status]
          )}
        >
          {statusLabels[project.status]}
        </span>
        <div className="flex gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="在线演示"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Name */}
      <h3 className="text-lg font-semibold text-white group-hover:text-primary-300 transition-colors mb-3">
        {project.name}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed mb-4">
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <Tag key={tech} variant="primary">
            {tech}
          </Tag>
        ))}
      </div>
    </div>
  );
}
