import { projects } from "@/data/projects";
import { RevealScope } from "@/components/motion/RevealScope";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/work/ProjectCard";
import styles from "./Work.module.css";


export function Work() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <RevealScope className="container">
        <SectionHeading
          index="02"
          label={`Selected client work — ${String(projects.length).padStart(2, "0")}`}
          id="work-title"
          aside={
            <p>
              Web platforms, websites and engineering we built for clients — publishers, manufacturers,
              universities and agencies. Client names are kept confidential. Open any project for the full
              story.
            </p>
          }
        >
          Selected <span className="blue">client work</span>
        </SectionHeading>

        <div className={`grid ${styles.list}`}>
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} layout="card" />
          ))}
        </div>
      </RevealScope>
    </section>
  );
}
