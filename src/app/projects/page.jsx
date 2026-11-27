import { PageHeading, ProjectCard } from '../../components/portfolio';
import { projects } from '../../lib/portfolio';

export const metadata = {
  title: 'Research Projects',
  description: 'Research projects in multimodal driving datasets, explainable AI, and autonomous vehicle control.',
  alternates: { canonical: '/projects/' },
};

export default function Projects() {
  const [first, ...others] = projects;

  return (
    <div className="shell inner-page">
      <PageHeading title="Research projects">
        Datasets, explanation frameworks, and applied AI for automated driving.
      </PageHeading>
      <div className="project-grid">
        <ProjectCard featured project={first} heading="h2" />
        {others.map((project) => <ProjectCard key={project.id} project={project} heading="h2" />)}
      </div>
    </div>
  );
}
