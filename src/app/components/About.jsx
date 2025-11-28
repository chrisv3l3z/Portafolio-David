"use client";
import { useEffect, useState } from "react";

export default function About() {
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

    const section = document.getElementById("about");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section
      id="about"
      className={`section fade-section ${isVisible ? "visible" : ""}`}
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-7xl md:text-8xl font-normal text-white mb-12 tracking-tight brutalist-text">
            About
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="space-y-8">
              <p className="text-white/90 text-2xl md:text-3xl leading-relaxed font-light tracking-wide brutalist-text">
                I AM A SOFTWARE DEVELOPER WITH 2 YEARS OF PROGRAMMING EXPERIENCE
                AND 6 MONTHS WORKING AS A FREELANCER IN THE DEVELOPMENT OF
                TECHNOLOGICAL PROJECTS.
              </p>

              <p className="text-white/90 text-2xl md:text-3xl leading-relaxed font-light tracking-wide brutalist-text">
                I SPECIALIZE IN CREATING WEB AND DESKTOP APPLICATIONS,
                INTEGRATING DIFFERENT TECHNOLOGIES AND QUICKLY ADAPTING TO NEW
                ENVIRONMENTS. DOMINO REACT, ANGULAR, PYTHON, JAVA, PHP, SQL
                SERVER, HTML, CSS AND JAVASCRIPT, WITH EXPERIENCE IN THE DESIGN,
                DEVELOPMENT AND IMPLEMENTATION OF COMPLETE SYSTEMS.
              </p>

              <p className="text-white/90 text-2xl md:text-3xl leading-relaxed font-light tracking-wide brutalist-text">
                I MANAGE VERSION CONTROL WITH GIT AND GITHUB, LINUX WORK
                ENVIRONMENTS, AND FRAMEWORKS LIKE DJANGO FOR BUILDING ROBUST AND
                SCALABLE APPLICATIONS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
