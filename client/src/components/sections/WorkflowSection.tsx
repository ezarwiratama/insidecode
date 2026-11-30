import { EditorialButton } from "@/components/motion/EditorialButton";
import { HairlineDivider } from "@/components/motion/HairlineDivider";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { WORKFLOW_STEPS } from "@/lib/workflow";

export function WorkflowSection() {
  return (
    <section
      id="proses"
      data-theme="white"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="process-title"
    >
      <div className="container-editorial">
        <SectionIntro
          index="04"
          label="Alur Kerja"
          headingId="process-title"
          titleLines={[
            <span key="p-1">Dari ide sampai rilis,</span>,
            <span key="p-2">
              <span className="font-serif font-normal italic text-royal">
                empat langkah.
              </span>
            </span>,
          ]}
        />

        <StaggerContainer
          className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-20 lg:grid-cols-4"
          stagger={0.1}
        >
          {WORKFLOW_STEPS.map((step) => (
            <StaggerItem key={step.index} className="min-w-0">
              <HairlineDivider className="bg-ink/25" />
              <div className="min-w-0 pt-5">
                <span className="font-mono text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.05em] text-royal">
                  {step.index}
                </span>
                <h3 className="mt-7 break-words text-balance text-lg font-semibold tracking-[-0.025em] sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[260px] text-secondary leading-[1.65] text-ink/70 text-pretty">
                  {step.copy}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal className="mt-14 lg:mt-20">
          <div className="flex flex-col gap-5 border-y border-ink/15 py-6 sm:flex-row sm:items-center sm:justify-end">
            <EditorialButton
              href="#mulai-proyek"
              variant="lime"
              size="md"
              className="shrink-0 self-start sm:self-auto"
            >
              Mulai Diskusi
            </EditorialButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
