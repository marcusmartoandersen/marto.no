import ContactForm from "@/components/ContactForm";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-32">
        <div className="max-w-2xl">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-6">
            Web &amp; Graphic Designer
          </p>
          <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.1] mb-8">
            Hi, I&apos;m Marcus.
            <br />
            I design things that feel right.
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl">
            I help brands and startups craft identities, interfaces, and
            experiences that are clear, considered, and built to last. Based in
            Norway — available worldwide.
          </p>
          <div className="flex gap-4 mt-10">
            <a
              href="#projects"
              className="px-8 py-3 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-black/15 text-sm rounded-lg hover:bg-black/5 transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 pb-32">
        <div className="flex items-end justify-between mb-12 border-t border-black/10 pt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Selected work</h2>
          <p className="text-sm text-gray-400">{projects.length} projects</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-black/10 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight mb-4">
              Let&apos;s work together
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Have a project in mind? I&apos;d love to hear about it. Fill in the form
              or email me directly at{" "}
              <a
                href="mailto:hello@marto.no"
                className="text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
              >
                hello@marto.no
              </a>
              .
            </p>
            <div className="space-y-3 text-sm text-gray-500">
              <p>
                <span className="text-black font-medium">Availability:</span>{" "}
                Open to new projects
              </p>
              <p>
                <span className="text-black font-medium">Response time:</span>{" "}
                Within 24 hours
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
