import { Action, PageHeading, PublicationList } from '../../components/portfolio';
import { awards, education, profile, publications, timeline } from '../../lib/portfolio';

export const metadata = {
  title: 'Curriculum Vitae',
  description: 'Experience, education, and publications of Ashkan Yousefi Zadeh.',
  alternates: { canonical: '/cv/' },
};

function CvSection({ title, children }) {
  return <section className="cv-section"><h2>{title}</h2><div>{children}</div></section>;
}

export default function Cv() {
  return (
    <div className="shell inner-page cv-page">
      <PageHeading eyebrow={profile.name} title={<>Curriculum <em>vitae.</em></>}>
        <p>Computer Science PhD candidate at {profile.university}. My work covers explainable AI, multimodal data, and autonomous driving.</p>
        <div className="actions">
          <Action href={profile.cv} icon="download" variant="primary" download>Download CV</Action>
          <Action href="/about/">About my research</Action>
        </div>
      </PageHeading>

      <CvSection title="Education">
        <ul className="cv-items">
          {education.map(([degree, university, period]) => (
            <li key={degree}>
              <div className="cv-item-head"><h3>{degree}</h3><span>{period}</span></div>
              <p>{university}</p>
            </li>
          ))}
        </ul>
      </CvSection>

      <CvSection title="Experience">
        <ul className="cv-items">
          {timeline.map(([period, role, description, credential]) => (
            <li key={role}>
              <div className="cv-item-head"><h3>{role}</h3><span>{period}</span></div>
              <p>{description}</p>
              {credential && <Action href={credential[0]} icon="external">Reviewer recognition</Action>}
            </li>
          ))}
        </ul>
        <Action href="/lectures/">Teaching and sample lecture</Action>
      </CvSection>

      <CvSection title="Publications">
        <PublicationList publications={publications} compact />
        <Action href="/publications/">Papers and posters</Action>
      </CvSection>

      <CvSection title="Awards">
        <ul className="cv-items">{awards.map((award) => <li key={award}>{award}</li>)}</ul>
      </CvSection>

      <CvSection title="Skills and tools">
        <dl className="cv-skills">
          <div><dt>Research</dt><dd>{profile.skills.join(', ')}</dd></div>
          <div><dt>Tools</dt><dd>{profile.tools.join(', ')}</dd></div>
        </dl>
      </CvSection>
    </div>
  );
}
