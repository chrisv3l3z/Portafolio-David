"use client";
import { useState, useEffect } from "react";
import { ExternalLink, Github, X } from "lucide-react";

const projects = [
  {
    title: "Gestión de clientes Globalmedia",
    desc: "WEB APPLICATION THAT MANAGES ALL CLIENTS OF THE GLOBALMEDIA COMPANY",
    img: "https://placehold.co/800x600/1a1a1a/4f46e5?text=Customer+Manager",
    category: "Customer Manager",
    year: "2025",
    demoLink: "#",
    codeLink: "#",
  },
  {
    title: "ACW group",
    desc: "WEBSITE DEDICATED TO DISPLAYING INFORMATION ABOUT THE ACW COMPANY",
    img: "https://placehold.co/800x600/1a1a1a/06b6d4?text=WEB-APP",
    category: "WEB APP",
    year: "2025",
    demoLink: "#",
    codeLink: "#",
  },
  {
    title: "Gestor de clientes",
    desc: "CLIENT MANAGER AS A PERSONAL PROJECT AND ENTREPRENEURSHIP",
    img: "https://placehold.co/800x600/1a1a1a/ec4899?text=Customer+Manager",
    category: "Customer Manager",
    year: "2025",
    demoLink: "#",
    codeLink: "#",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById("projects");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section
      id="projects"
      className={`section fade-section ${isVisible ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-7xl md:text-8xl font-normal text-white mb-6 tracking-tight brutalist-text">
            WORK
          </h2>
          <p className="text-2xl text-white/60 max-w-3xl mx-auto font-light tracking-wide brutalist-text">
            SELECTED PROJECTS WHERE I'VE APPLIED INNOVATIVE SOLUTIONS
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <article
              key={index}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="overflow-hidden rounded-lg mb-4 hover-lift card-solid border border-white/20">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-light text-white group-hover:text-white/80 transition-colors tracking-wide uppercase">
                    {project.title}
                  </h3>
                  <span className="text-sm text-white/50 tracking-wide">
                    {project.year}
                  </span>
                </div>
                <p className="text-white/70 text-base leading-relaxed font-light tracking-wide uppercase">
                  {project.desc}
                </p>
                <span className="inline-block text-xs text-white/50 border border-white/30 rounded-full px-3 py-1 font-light tracking-wide uppercase">
                  {project.category}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay">
          <div
            className="bg-black/95 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20 backdrop-blur-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/80 rounded-full text-white hover:bg-white/20 transition-colors border border-white/20"
              >
                <X size={20} />
              </button>

              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                className="w-full h-64 md:h-96 object-cover"
              />

              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-light text-white mb-2 tracking-wide uppercase">
                      {selectedProject.title}
                    </h3>
                    <div className="flex gap-2">
                      <span className="text-sm text-white/70 border border-white/30 rounded-full px-3 py-1 font-light tracking-wide uppercase">
                        {selectedProject.category}
                      </span>
                      <span className="text-sm text-white/70 border border-white/30 rounded-full px-3 py-1 font-light">
                        {selectedProject.year}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-white/70 text-lg leading-relaxed mb-8 font-light tracking-wide uppercase">
                  {selectedProject.desc}
                </p>

                <div className="flex gap-4">
                  <a
                    href={selectedProject.demoLink}
                    className="flex items-center gap-2 border border-white text-white px-6 py-3 rounded hover:bg-white hover:text-black transition-colors font-light text-sm tracking-wide uppercase"
                  >
                    <ExternalLink size={16} />
                    VIEW DEMO
                  </a>
                  <a
                    href={selectedProject.codeLink}
                    className="flex items-center gap-2 border border-white/30 text-white/70 px-6 py-3 rounded hover:border-white hover:text-white transition-colors font-light text-sm tracking-wide uppercase"
                  >
                    <Github size={16} />
                    SOURCE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
