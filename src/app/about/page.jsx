import Image from 'next/image';
import { Action, PageHeading, ResearchPhoto, YouTubeVideo } from '../../components/portfolio';
import { asset, profile, supervisors, timeline } from '../../lib/portfolio';

export const metadata = {
  title: 'About',
  description: 'Research background, experience, teaching, and education of Ashkan Yousefi Zadeh.',
  alternates: { canonical: '/about/' },
};

const education = [
  ['PhD in Computer Science', 'Queensland University of Technology · 2023–present'],
  ['MSc in Mechanical Engineering', 'University of Guilan · 2019–2022'],
  ['BSc in Mechanical Engineering', 'Islamic Azad University · 2013–2018'],
];

const awards = [
  'IEEE Human-Centric AI Summer School Scholarship, 2024',
  'ARC Postgraduate Research Stipend and QUT Postgraduate Research Award',
  'QUT Runner-up, Visualise Your Thesis Competition, 2023',
];

export default function About() {
  return (
    <div className="shell inner-page">
      <PageHeading title="About me" eyebrow="Ashkan Yousefi Zadeh" />
      <section className="about-intro" id="bio">
        <div className="prose">
          <p className="lead">I’m a Computer Science PhD candidate at Queensland University of Technology and a researcher with the ARC Training Centre for Automated Vehicles in Rural and Remote Regions (AVR3).</p>
          <p>My thesis develops natural language explanations for automated vehicles. I build multimodal driving datasets, evaluate vision-language models, and study how people explain driving events. I use human-subject studies to examine what makes an explanation useful and how it affects trust.</p>
          <p>My work draws on machine learning, natural language processing, computer vision, and human factors.</p>
          <div className="actions">
            <Action href={profile.cv} icon="download" variant="primary" download>Download CV</Action>
            <Action href="/lectures/">Teaching</Action>
          </div>
        </div>
        <ResearchPhoto portrait />
      </section>

      <section className="detail-section" id="experience">
        <h2>Experience</h2>
        <ul className="entry-list timeline">
          {timeline.map(([period, title, text, link]) => (
            <li key={title}>
              <p className="eyebrow">{period}</p>
              <div>
                <h3>{title}</h3>
                <p className="entry-detail">{text}</p>
                {link && <Action href={link} icon="external">Reviewer recognition</Action>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="detail-section about-two-column" id="education">
        <div>
          <h2>Education</h2>
          <ul className="simple-list">
            {education.map(([degree, university]) => (
              <li key={degree}><h3>{degree}</h3><p>{university}</p></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Awards and recognition</h2>
          <ul className="simple-list">
            {awards.map((award) => <li key={award}>{award}</li>)}
          </ul>
        </div>
      </section>

      <section className="detail-section" id="supervision">
        <h2>PhD supervision</h2>
        <div className="about-two-column">
          {supervisors.map(([name, role, text, photo]) => (
            <article className="person" key={name}>
              <Image src={asset(photo)} alt="" width={72} height={72} />
              <div>
                <p className="eyebrow">{role}</p>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-section" id="research-life">
        <h2>Research in the field</h2>
        <div className="about-two-column">
          <figure className="detail-figure">
            <div><Image src={asset('narrate/eccv_1.jpg')} alt="Ashkan and Tina Mehraban beside their NARRATE poster" fill sizes="(max-width: 640px) 92vw, 44vw" /></div>
            <figcaption>Presenting NARRATE with Tina Mehraban at ECCV 2026 DriveX.</figcaption>
          </figure>
          <figure className="detail-figure">
            <div><Image src={asset('Kia.jpeg')} alt="Kia EV6 fitted with research sensors" fill sizes="(max-width: 640px) 92vw, 44vw" /></div>
            <figcaption>The instrumented Kia EV6 used for naturalistic driving data collection.</figcaption>
          </figure>
        </div>
        <Action href="/projects/narrate/">View the NARRATE project</Action>
      </section>

      <section className="detail-section" id="videos">
        <h2>Videos</h2>
        <div className="about-two-column">
          <article>
            <h3>Visualise Your Thesis 2023</h3>
            <p>My QUT runner-up entry, A Human-Centric eXplainable Automated Vehicle (XAV).</p>
            <YouTubeVideo videoId="gLMgbKoO8_U" title="Visualise Your Thesis 2023 by Ashkan Yousefi Zadeh" />
          </article>
          <article>
            <h3>Nudgeathon 2023</h3>
            <p>Highlights from QUT’s behavioural change competition, in which I participated.</p>
            <YouTubeVideo videoId="-C-p83ck5Ok" title="Nudgeathon 2023 event highlights" />
          </article>
        </div>
      </section>

      <section className="detail-section" id="memorial">
        <p className="eyebrow">In loving memory</p>
        <h2>Prof. Ali Jamali</h2>
        <div className="person memorial">
          <Image src={asset('Dr_Jamali.jpeg')} alt="Professor Ali Jamali" width={112} height={112} />
          <div className="prose">
            <p>Prof. Ali Jamali was one of the rare people who genuinely changed the direction of my life. He guided me, believed in me, and opened doors I never imagined I could walk through.</p>
            <p>His lessons, kindness, and legacy stay with me. Everything I achieve from this point on carries a part of his influence.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
