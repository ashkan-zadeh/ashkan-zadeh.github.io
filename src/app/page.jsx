import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import Image from 'next/image';
import news from '../../data/news.json';
import DrivingBackground from '../components/driving-background';
import LegacyHomeLinks from '../components/legacy-home-links';
import { Action, NewsList, ProjectCard, PublicationList, SectionHeading } from '../components/portfolio';
import { awards, education, profile, projects, publications, timeline } from '../lib/portfolio';

export const metadata = {
  alternates: { canonical: '/' },
};

const [automotive, vehicleSociety, teaching, doctoral] = timeline;
const careerHighlights = [doctoral, teaching, automotive, vehicleSociety];

export default function Home() {
  const [narrate, ...otherProjects] = projects;
  return (
    <>
      <LegacyHomeLinks />
      <section className="home-hero" id="about">
        <DrivingBackground />
        <div className="shell hero-inner">
          <div className="hero-portrait">
            <Image
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              width={460}
              height={460}
              preload
            />
          </div>
          <div className="hero-copy">
            <p className="now-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>PhD candidate at <strong>QUT</strong></span>
            </p>
            <h1 className="hero-title">
              <span>Explainable and human-centred AI</span>{' '}
              <em>for intelligent systems.</em>
            </h1>
            <p className="hero-lede">
              I’m <strong>{profile.name}</strong>. I develop methods that help people understand and evaluate AI decisions across applications. My current research focuses on automated vehicles and combines multimodal driving data, vision-language models, and human factors.
            </p>
            <div className="actions hero-actions">
              <Action href="/projects/" variant="primary">View research</Action>
              <Action href="/publications/" variant="secondary" icon={null}>Publications</Action>
              <Action href="/cv/" icon={null}>CV</Action>
            </div>
            <ul className="hero-meta">
              <li><MapPin size={15} aria-hidden="true" /> {profile.location}</li>
              <li><GraduationCap size={16} aria-hidden="true" /> Computer Science PhD</li>
              <li><BookOpen size={15} aria-hidden="true" /> <a href={profile.centreUrl}>ARC Training Centre for Automated Vehicles (AVR3)</a></li>
            </ul>
          </div>
        </div>
      </section>

      <div className="shell">
        <section className="home-section" id="research">
          <SectionHeading backdrop="detection" eyebrow="Research projects" title={<>Selected <em>work.</em></>}>
            <Action href="/projects/">All projects</Action>
          </SectionHeading>
          <div className="project-grid home-projects">
            <ProjectCard featured project={narrate} />
            {otherProjects.slice(0, 4).map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <ul className="recognition" aria-label="Selected recognition">
          {awards.map((award) => <li key={award}>{award}</li>)}
        </ul>

        <section className="home-section" id="path">
          <SectionHeading backdrop="features" eyebrow="Academic background" title={<>Experience and <em>education.</em></>}>
            <Action href="/cv/">Full CV</Action>
          </SectionHeading>
          <ol className="career-list">
            {careerHighlights.map(([period, title, description]) => (
              <li key={title}>
                <span className="career-date">{period}</span>
                <strong>{title}</strong>
                <span className="career-detail">{description}</span>
              </li>
            ))}
            {education.slice(1).map(([degree, university, period]) => (
              <li key={degree}>
                <span className="career-date">{period}</span>
                <strong>{degree}</strong>
                <span className="career-detail">{university}</span>
              </li>
            ))}
          </ol>
          <nav className="section-links" aria-label="Academic background">
            <Action href="/about/#skills">Skills and tools</Action>
            <Action href="/about/#research-interests">Research interests</Action>
            <Action href="/about/#research-life">Research in the field</Action>
            <Action href="/lectures/">Lectures</Action>
            <Action href="/about/#videos">Videos</Action>
          </nav>
        </section>

        <section className="home-section" id="publications">
          <SectionHeading backdrop="segmentation" eyebrow="Papers" title={<>Recent <em>publications.</em></>}>
            <Action href="/publications/">All publications</Action>
          </SectionHeading>
          <PublicationList publications={publications.slice(0, 3)} compact />
        </section>

        <section className="home-section" id="news">
          <SectionHeading backdrop="attention" eyebrow="News feed" title={<>AI and <em>mobility news.</em></>}>
            <Action href="/news-archive/">News archive</Action>
          </SectionHeading>
          <NewsList items={news.items.slice(0, 10)} />
        </section>
      </div>
    </>
  );
}
