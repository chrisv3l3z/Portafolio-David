"use client";
import { useEffect } from "react";

export default function ScrollManager() {
  useEffect(() => {
    const handleScroll = () => {
      const globalOverlay = document.getElementById("global-overlay");
      if (!globalOverlay) return;

      const heroSection = document.getElementById("hero");
      const aboutSection = document.getElementById("about");
      const projectsSection = document.getElementById("projects");
      const contactSection = document.getElementById("contact");

      if (!heroSection || !aboutSection || !projectsSection || !contactSection)
        return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const heroBottom = heroSection.offsetHeight;
      const aboutTop = aboutSection.offsetTop;
      const aboutBottom = aboutTop + aboutSection.offsetHeight;
      const projectsTop = projectsSection.offsetTop;
      const projectsBottom = projectsTop + projectsSection.offsetHeight;
      const contactTop = contactSection.offsetTop;
      const contactBottom = contactTop + contactSection.offsetHeight;

      let opacity = 0;

      if (scrollY < heroBottom * 0.7) {
        opacity = Math.min(scrollY / (heroBottom * 0.7), 1);
      } else if (scrollY >= heroBottom * 0.7 && scrollY < aboutBottom) {
        opacity = 1;
      } else if (scrollY >= projectsTop && scrollY < projectsBottom * 0.7) {
        opacity = 1;
      } else if (scrollY >= projectsBottom * 0.7 && scrollY < contactTop) {
        const transitionStart = projectsBottom * 0.7;
        const transitionEnd = contactTop;
        const transitionLength = transitionEnd - transitionStart;
        const progressInTransition = scrollY - transitionStart;

        opacity = 1 - Math.min(progressInTransition / transitionLength, 1);
      } else if (scrollY >= contactTop) {
        opacity = 0;
      }

      globalOverlay.style.background = `rgba(0, 0, 0, ${opacity})`;
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
}
