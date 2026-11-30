import { ProjectsShowcase } from "@/components/motion/ProjectsShowcase";
import { SectionIntro } from "@/components/ui/SectionIntro";
import type { Project } from "@/lib/types";

export function WorksSection({ projects }: { projects: Project[] }) {
  return (
    <section
      id="projects"
      data-theme="navy"
      className="section-pad relative overflow-hidden bg-[radial-gradient(120%_100%_at_50%_0%,#0B1A5C_0%,#0B0F14_72%)] text-white"
      aria-labelledby="works-title"
    >
      <div className="container-editorial relative">
        <SectionIntro
          theme="dark"
          index="03"
          label="Projects & Demo"
          headingId="works-title"
          titleLines={[
            <span key="w-1">Tiga demo,</span>,
            <span key="w-2">
              <span className="font-serif font-normal italic text-lime">
                silakan coba.
              </span>
            </span>,
          ]}
        />

        <ProjectsShowcase projects={projects} />
      </div>
    </section>
  );
}
