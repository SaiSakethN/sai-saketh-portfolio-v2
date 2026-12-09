import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import { projects, type Project } from "../data/portfolio";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/Tabs";
import ProjectPreview from "./ProjectPreview";

const features = [
  {
    id: "urbanlake",
    field: "Data engineering",
    decision: "Forecast on a chronological split, not a random one.",
    evidence: "23,008,706 NYC 311 requests reconciled across 83 monthly partitions. Forecasts are compared with a seasonal-naive baseline.",
    takeaway: "The hosted explorer serves aggregates and saved forecasts. Kafka, Spark, and the full raw dataset run locally.",
    evidenceLabel: "Full-data run ledger",
    tryLink: { href: "https://urbanlake-three.vercel.app/", label: "Open analytics explorer" },
  },
  {
    id: "knowdoc-ai",
    field: "Generative AI",
    decision: "Let readers open the original passage behind an answer.",
    evidence: "The local evaluation compares four retrieval modes on 80 developer-authored cases, including results where hybrid retrieval underperformed.",
    takeaway: "The public demo uses keyword search and exact supported facts. Vector, hybrid, and generative answering run locally.",
    evidenceLabel: "Evaluation report",
    tryLink: { href: "https://knowdoc-ai.vercel.app/?demo=citations", label: "Try the no-account sample" },
  },
  {
    id: "careflow-ai",
    field: "Applied machine learning",
    decision: "Split by hospital to reduce leakage between datasets.",
    evidence: "The public-use dataset contains 16,025 emergency department visits. The evaluation design keeps hospitals disjoint between training, validation, and test sets.",
    takeaway: "This is a retrospective local research prototype. Final held-out evaluation is pending; it is not clinically validated.",
    evidenceLabel: "Target and cohort definition",
  },
].map((feature) => ({
  ...feature,
  project: projects.find((project) => project.id === feature.id)!,
}));

export default function FeaturedProjects({
  onOpen,
}: {
  onOpen: (project: Project, button: HTMLButtonElement) => void;
}) {
  return (
    <div className="featured-work">
      <p className="eyebrow">Start with these three</p>
      <Tabs defaultValue={features[0].id} aria-label="Featured project showcase">
        <TabsList aria-label="Featured projects">
          {features.map(({ id, project }, index) => (
            <TabsTrigger value={id} key={id}>
              <span className="featured-index" aria-hidden="true">0{index + 1}</span>
              {project.title}
            </TabsTrigger>
          ))}
        </TabsList>
        {features.map(({ id, field, decision, evidence, takeaway, evidenceLabel, tryLink, project }) => (
          <TabsContent key={id} value={id}>
            <div className="featured-layout">
              <div className="featured-copy">
                <p className="eyebrow">{field} / {project.status}</p>
                <h4>{project.title}</h4>
                <p>{project.summary}</p>
                <dl className="featured-evidence">
                  <div><dt>Design decision</dt><dd>{decision}</dd></div>
                  <div><dt>What I verified</dt><dd>{evidence}</dd></div>
                  <div><dt>What you can try</dt><dd>{takeaway}</dd></div>
                </dl>
                <div className="featured-actions">
                  <button className="button primary" onClick={(event) => onOpen(project, event.currentTarget)}>
                    Read case study <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  {tryLink && (
                    <a className="text-link" href={tryLink.href} target="_blank" rel="noreferrer">
                      {tryLink.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  <a className="text-link" href={project.documentation} target="_blank" rel="noreferrer">
                    {evidenceLabel} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="featured-figure">
                <ProjectPreview project={project} />
                <div className="featured-pipeline">
                  <p className="eyebrow"><GitBranch size={14} aria-hidden="true" /> How it works</p>
                  <ol aria-label={project.title + " workflow"}>
                    {project.workflow.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
