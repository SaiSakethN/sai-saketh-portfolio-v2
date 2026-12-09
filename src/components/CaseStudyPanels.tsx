import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../data/portfolio";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/Tabs";
// Adapted from the MIT-licensed shadcn/ui Aspect Ratio on 21st.dev:
// https://21st.dev/@shadcn/components/aspect-ratio. License: docs/SHADCN-UI-LICENSE.md.
import { Root as AspectRatio } from "@radix-ui/react-aspect-ratio";
import "./case-study-panels.css";

export default function CaseStudyPanels({ project }: { project: Project }) {
  const imageKind = project.image.endsWith(".svg")
    ? "architecture illustration"
    : "application or report screenshot";
  return (
    <Tabs defaultValue="overview" className="case-study-tabs">
      <TabsList aria-label="Case study sections" className="case-study-tab-list">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="build">How I built it</TabsTrigger>
        <TabsTrigger value="results">Results</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="case-study-tab-panel">
        <h3>The problem</h3>
        <p>{project.problem}</p>
        <figure className="case-study-figure">
          <AspectRatio ratio={2} className="case-study-image">
            <img src={project.image} alt={project.title + " " + imageKind} />
          </AspectRatio>
          <figcaption>
            <a href={project.image} target="_blank" rel="noreferrer">
              Open full-size {imageKind}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </TabsContent>
      <TabsContent value="build" className="case-study-tab-panel">
        <h3>My technical contribution</h3>
        <ul>
          {project.approach.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h3>High-level workflow</h3>
        <ol className="case-workflow">
          {project.workflow.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item}
              {index < project.workflow.length - 1 && <ArrowRight size={15} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </TabsContent>
      <TabsContent value="results" className="case-study-tab-panel">
        <h3>Results &amp; impact</h3>
        <p>{project.outcome}</p>
      </TabsContent>
    </Tabs>
  );
}
