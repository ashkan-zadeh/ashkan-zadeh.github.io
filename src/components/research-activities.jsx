import { Action, PhotoFigure } from './portfolio';

const activities = [
  {
    period: '2025 · Istanbul',
    title: 'World Conference on eXplainable AI',
    description: 'I presented PsyLingXAV, a psycholinguistics design framework for explainable AI in automated vehicles. Highlights included Wojciech Samek’s SemanticLens keynote and Sebastian Lapuschkin and Cosimo Fiorini’s session on using XAI in industry.',
    photos: [
      ['xai_2025_1.jpeg', 'World Conference on eXplainable AI in Istanbul'],
      ['xai_2025_2.jpeg', 'Presenting PsyLingXAV at XAI 2025'],
      ['xai_2025_3.jpeg', 'Conference sessions at XAI 2025'],
      ['xai_2025_4.jpeg', 'Networking at XAI 2025'],
    ],
    link: ['/asset/pdf/psylingxav-poster.pdf', 'View the PsyLingXAV poster'],
  },
  {
    period: 'July 2024 · Swinburne University of Technology',
    title: 'IEEE Industry-Academia Summer School',
    description: 'I attended the Human-Centric AI-powered Autonomous Systems summer school on an IEEE scholarship. I met Prof. Saeid Nahavandi and heard Prof. Chee Peng Lim discuss computational intelligence for analytics and decision support, including neural networks and fuzzy systems. Dr. Soo Beng Koh spoke about managing innovation and his experience with CAN bus and DeviceNet.',
    photos: [
      ['prof_nahavandi.jpeg', 'With Prof. Saeid Nahavandi at the IEEE summer school'],
      ['cpl_1.jpeg', 'With Prof. Chee Peng Lim at the IEEE summer school'],
      ['cpl_2.jpeg', 'Prof. Chee Peng Lim’s session on computational intelligence'],
      ['sbk_1.jpeg', 'With Dr. Soo Beng Koh at the IEEE summer school'],
      ['sbk_2.jpeg', 'Dr. Soo Beng Koh’s session on managing innovation'],
    ],
  },
  {
    period: '2024',
    title: 'Guest speaker at the IEEE VTS Student Branch Chapter',
    description: 'At the invitation of the IEEE Vehicular Technology Society Student Branch Chapter at NSS College of Engineering, I spoke about autonomous vehicle technology, its practical applications, and the ethical questions it raises.',
    photos: [['vts.jpeg', 'Guest talk on autonomous vehicles for the IEEE VTS Student Branch Chapter']],
  },
  {
    period: '2024',
    title: 'MAIC–QUT AI and Road Safety discussion group',
    description: 'I joined the MAIC–QUT Road Safety Research Collaboration’s monthly discussion on how generative AI could support road safety research across academia, government, and industry.',
    photos: [['AIRs.jpeg', 'MAIC–QUT AI and Road Safety discussion group']],
  },
  {
    period: '2023',
    title: 'QUT Nudgeathon',
    description: 'I took part in QUT’s two-and-a-half-day behavioural change competition. Teams worked on real social problems and presented proposals to judges from academia, government, and industry.',
    photos: [
      ['nudge2023.jpg', 'Team presentation at Nudgeathon 2023'],
      ['nudge2023_2.jpg', 'Group session at Nudgeathon 2023'],
      ['nudge2023_3.jpg', 'Nudgeathon 2023 event'],
    ],
    link: ['https://research.qut.edu.au/best/nudgeathon-2023/', 'Read about Nudgeathon 2023'],
  },
];

export default function ResearchActivities() {
  return (
    <section className="detail-section" id="outreach">
      <h2>Conferences and outreach</h2>
      {activities.map(({ period, title, description, photos, link }) => (
        <details className="activity" key={title}>
          <summary><h3>{title}</h3><span className="eyebrow">{period}</span></summary>
          <div className="activity-content">
            <p>{description}</p>
            {link && <Action href={link[0]} icon="external">{link[1]}</Action>}
            <div className="activity-gallery">
              {photos.map(([photo, alt]) => (
                <PhotoFigure key={photo} photo={photo} alt={alt} sizes="(max-width: 540px) 92vw, (max-width: 760px) 44vw, 30vw" />
              ))}
            </div>
          </div>
        </details>
      ))}
    </section>
  );
}
