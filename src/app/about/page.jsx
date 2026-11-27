import Image from 'next/image';
import { Action, PageHeading, PhotoFigure, ResearchPhoto, YouTubeVideo } from '../../components/portfolio';
import ResearchActivities from '../../components/research-activities';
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

const researchInterests = [
  ['Automated vehicles and computer vision', 'Perception, scene understanding, sensor evidence, and driving context.', 'concept-computer-vision-av.jpg'],
  ['LLMs and natural language processing', 'Language generation, linguistic building blocks, and structured explanation content.', 'concept-llm-nlp.jpg'],
  ['Human-centred AI and trust', 'Explanation design grounded in user needs, transparency, interpretability, and trust calibration.', 'concept-human-centred-ai.jpg'],
];

const sectionLinks = [
  ['Skills and tools', 'skills'],
  ['Research interests', 'research-interests'],
  ['Experience', 'experience'],
  ['Education and awards', 'education'],
  ['PhD supervision', 'supervision'],
  ['Research in the field', 'research-life'],
  ['Conferences and outreach', 'outreach'],
  ['Videos', 'videos'],
];

export default function About() {
  return (
    <div className="shell inner-page">
      <PageHeading title="About me" eyebrow="Ashkan Yousefi Zadeh" />
      <section className="about-intro" id="bio">
        <div className="prose">
          <p className="lead">I’m a Computer Science PhD candidate at <a href={profile.universityUrl}>{profile.university}</a> and a researcher with the <a href={profile.centreUrl}>ARC Training Centre for Automated Vehicles in Rural and Remote Regions (AVR3)</a>.</p>
          <p>My thesis develops natural language explanations for automated vehicles. I build multimodal driving datasets, evaluate vision-language models, and study how people explain driving events. I use human-subject studies to examine what makes an explanation useful and how it affects trust.</p>
          <p>My work draws on machine learning, natural language processing, computer vision, and human factors.</p>
          <div className="actions">
            <Action href={profile.cv} icon="download" variant="primary" download>Download CV</Action>
            <Action href="/lectures/">Teaching</Action>
          </div>
        </div>
        <ResearchPhoto portrait />
      </section>

      <nav className="section-links" aria-label="About page sections">
        {sectionLinks.map(([label, id]) => <Action key={id} href={`#${id}`}>{label}</Action>)}
      </nav>

      <section className="detail-section" id="skills">
        <h2>Skills and tools</h2>
        <div className="about-two-column skills-grid">
          <div>
            <h3>Research and technical skills</h3>
            <ul className="tag-list">{profile.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
          <div>
            <h3>Tools</h3>
            <ul className="tag-list">{profile.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="detail-section" id="research-interests">
        <h2>Research interests</h2>
        <div className="research-interests">
          {researchInterests.map(([title, description, photo]) => (
            <article key={title}>
              <PhotoFigure photo={photo} alt={title} sizes="(max-width: 540px) 92vw, (max-width: 760px) 44vw, 30vw" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="research-pipeline">
          <PhotoFigure
            photo="concept-research-pipeline.jpg"
            alt="Automated vehicle perception and explanation research pipeline"
            caption="My work connects perception, learned representation, explanation generation, and human-centred evaluation."
          />
          <div className="prose">
            <h3>Research questions</h3>
            <ul className="simple-list">
              <li><strong>Explainable AI.</strong> How should automated vehicle decisions be represented, selected, and justified?</li>
              <li><strong>Psycholinguistics.</strong> Which linguistic choices make explanations clearer and more actionable?</li>
              <li><strong>Human–machine interaction.</strong> How do explanations affect attention, trust, and behavioural response?</li>
              <li><strong>Safety-critical AI.</strong> How can explanation models support responsible autonomy on the road?</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="detail-section" id="experience">
        <h2>Experience</h2>
        <ul className="entry-list timeline">
          {timeline.map(([period, title, text, credential]) => (
            <li key={title}>
              <p className="eyebrow">{period}</p>
              <div>
                <h3>{title}</h3>
                <p className="entry-detail">{text}</p>
                {credential && (
                  <div className="reviewer-certificate">
                    <a href={credential[0]}>
                      <Image src={asset(credential[1])} alt="Elsevier Certificate of Reviewing for Transportation Research Part F (PDF)" width={2339} height={1654} />
                    </a>
                    <Action href={credential[0]} icon="external">Reviewer recognition</Action>
                  </div>
                )}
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
          <PhotoFigure photo="narrate/eccv_1.jpg" alt="Ashkan and Tina Mehraban beside their NARRATE poster" caption="Presenting NARRATE with Tina Mehraban at ECCV 2026 DriveX." />
          <PhotoFigure photo="Kia.jpeg" alt="Kia EV6 fitted with research sensors" caption="The instrumented Kia EV6 used for naturalistic driving data collection." />
          <PhotoFigure photo="AVR3_1.jpeg" alt="AVR3 research team" caption="The AVR3 research team advancing automated vehicles in rural and remote Australia." />
          <PhotoFigure photo="AVR3_2.jpeg" alt="AVR3 research demonstration" caption="Research demonstration at RACQ Mobility Centre, Mount Cotton." />
          <PhotoFigure photo="ashkan_tina.jpg" alt="Ashkan and Tina Mehraban at the PhD confirmation seminar" caption="With Zahra (Tina) Mehraban at my PhD confirmation seminar." />
        </div>
        <Action href="/projects/narrate/">View the NARRATE project</Action>
      </section>

      <ResearchActivities />

      <section className="detail-section" id="videos">
        <h2>Videos</h2>
        <div className="about-two-column">
          <article>
            <h3>Visualise Your Thesis 2023</h3>
            <p>My QUT runner-up entry, A Human-Centric eXplainable Automated Vehicle (XAV), introduced my research to a non-specialist audience through visual storytelling.</p>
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
