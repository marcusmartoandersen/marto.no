import Link from "next/link";
import Image from "next/image";
import { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 mb-4">
        <Image
          src={project.coverImage}
          alt={project.title}
          width={800}
          height={600}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">{project.category} — {project.year}</p>
          <h3 className="text-base font-medium leading-snug group-hover:opacity-60 transition-opacity">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-gray-500 leading-relaxed">{project.description}</p>
        </div>
      </div>
    </Link>
  );
}
