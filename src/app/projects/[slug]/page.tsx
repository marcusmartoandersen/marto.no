import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProject, projects } from "@/lib/projects";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Marcus Marto Andersen`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Back */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-black transition-colors mb-12"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All work
      </Link>

      {/* Header */}
      <div className="mb-12">
        <p className="text-sm text-gray-400 uppercase tracking-widest mb-3">
          {project.category} — {project.year}
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight mb-6">
          {project.title}
        </h1>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs border border-black/10 rounded-full text-gray-500"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Cover image */}
      <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100 mb-16">
        <Image
          src={project.coverImage}
          alt={project.title}
          width={1200}
          height={675}
          className="w-full h-full object-cover"
          priority
        />
      </div>

      {/* Description */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4">About the project</h2>
          <p className="text-gray-600 leading-relaxed text-base">{project.longDescription}</p>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-6 py-2.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors"
            >
              View live project
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-4">Details</h3>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-gray-400">Category</dt>
              <dd className="font-medium">{project.category}</dd>
            </div>
            <div>
              <dt className="text-gray-400">Year</dt>
              <dd className="font-medium">{project.year}</dd>
            </div>
            <div>
              <dt className="text-gray-400">Tags</dt>
              <dd className="font-medium">{project.tags.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Additional images */}
      {project.images.length > 0 && (
        <div className="space-y-6">
          {project.images.map((src, i) => (
            <div key={i} className="overflow-hidden rounded-2xl bg-gray-100">
              <Image
                src={src}
                alt={`${project.title} — image ${i + 1}`}
                width={1200}
                height={800}
                className="w-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* Next project */}
      <div className="mt-24 pt-12 border-t border-black/10">
        <p className="text-sm text-gray-400 mb-2">More work</p>
        <Link
          href="/#projects"
          className="text-xl font-semibold hover:opacity-60 transition-opacity"
        >
          View all projects →
        </Link>
      </div>
    </div>
  );
}
