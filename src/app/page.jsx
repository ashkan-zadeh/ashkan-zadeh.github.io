import { BrainCircuit, Database, MapPin, Route } from 'lucide-react';
import news from '../../data/news.json';
import LegacyHomeLinks from '../components/legacy-home-links';
import { Action, NewsList, ProjectCard, PublicationList, ResearchPhoto, SectionHeading } from '../components/portfolio';
import { profile, projects, publications } from '../lib/portfolio';

export const metadata = {
  alternates: { canonical: '/' },
};

const researchAreas = [
  ['Explainable AI', 'Vision-language models and explanation design', BrainCircuit],
  ['Multimodal data', 'Naturalistic driving datasets and sensor fusion', Database],
  ['Autonomous driving', 'Human factors and safety-critical systems', Route],
];

export default function Home() {
  const [narrate, ...otherProjects] = projects;
  return (
    <div className="shell">
      <LegacyHomeLinks />
      <section className="home-hero" id="about">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Computer Science PhD <span>·</span> QUT</p>
          <h1>Ashkan<br />Yousefi Zadeh<span>.</span></h1>
          <p className="hero-role">Applied AI researcher in autonomous driving.</p>
          <p className="hero-description">
            I study how automated vehicles can use what they see to explain their decisions in language people understand.
          </p>
          <div className="actions">
            <Action href="/projects/" variant="primary">View research</Action>
            <Action href={profile.cv} icon="download" variant="secondary" download>Download CV</Action>
          </div>
          <p className="location"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
        </div>
        <ResearchPhoto />
      </section>

      <section className="focus-strip" aria-label="Research areas">
        {researchAreas.map(([title, description, Icon]) => (
          <div className="focus-item" key={title}>
            <Icon size={23} strokeWidth={1.65} aria-hidden="true" />
            <div><h2>{title}</h2><p>{description}</p></div>
          </div>
        ))}
      </section>

      <section className="home-section" id="research">
        <SectionHeading title="Selected research"><Action href="/projects/">All projects</Action></SectionHeading>
        <div className="project-grid">
          <ProjectCard featured project={narrate} />
          {otherProjects.slice(0, 2).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      <section className="home-section" id="publications">
        <SectionHeading title="Recent publications">
          <Action href="/publications/">All publications</Action>
        </SectionHeading>
        <PublicationList publications={publications.slice(0, 3)} compact />
      </section>

      <section className="home-section">
        <SectionHeading title="Academic background"><Action href="/about/">About me</Action></SectionHeading>
        <p className="entry-detail">I’m a PhD candidate at Queensland University of Technology and a researcher with the ARC Training Centre for Automated Vehicles in Rural and Remote Regions (AVR3).</p>
        <nav className="section-links" aria-label="Academic background">
          <Action href="/about/#skills">Skills and tools</Action>
          <Action href="/about/#research-interests">Research interests</Action>
          <Action href="/about/#experience">Experience</Action>
          <Action href="/about/#research-life">Research in the field</Action>
          <Action href="/lectures/">Lectures</Action>
          <Action href="/about/#videos">Videos</Action>
        </nav>
      </section>

      <section className="home-section" id="news">
        <SectionHeading title="AI and mobility news">
          <Action href="/news-archive/">News archive</Action>
        </SectionHeading>
        <NewsList items={news.items.slice(0, 10)} />
      </section>
    </div>
  );
}
