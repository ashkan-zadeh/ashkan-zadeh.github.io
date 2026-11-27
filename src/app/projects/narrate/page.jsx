import Image from 'next/image';
import { Action, PageHeading } from '../../../components/portfolio';
import { asset, publications } from '../../../lib/portfolio';

const poster = '/asset/pdf/narrate-poster-drivex.pdf';
const video = '/asset/video/NARRATE.mp4';
const sample = asset('narrate/narrate_sample.webp');
const [narrate] = publications;
const paper = narrate[5];

export const metadata = {
  title: 'NARRATE Driving Dataset',
  description: 'NARRATE pairs real-world Australian driving data with human explanations across 2,050 annotated events.',
  alternates: { canonical: '/projects/narrate/' },
};

const metrics = [
  ['2,050', 'Annotated events'],
  ['35', 'Drivers'],
  ['5', 'Sensor and data streams'],
];

export default function Narrate() {
  return (
    <div className="shell inner-page">
      <Action href="/projects/" icon={null}>← All projects</Action>
      <PageHeading eyebrow="Dataset · ECCV 2026 DriveX Workshop" title="NARRATE">
        <p>A Multimodal Real-World Australian Driving Dataset for Human-Centred Explanations in Automated Driving.</p>
        <div className="actions">
          <Action href={paper} icon="external" variant="primary">Read the preprint</Action>
          <Action href={poster} icon="external" variant="secondary">View poster</Action>
        </div>
      </PageHeading>

      <dl className="dataset-metrics">
        {metrics.map(([value, label]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>

      <section className="detail-section">
        <h2>Dataset showcase</h2>
        <p>Five annotated driving events with multimodal sensor data and natural language explanations.</p>
        <video className="embed-video" controls playsInline preload="none" poster={sample}>
          <source src={video} type="video/mp4" />
          <a href={video}>Watch the NARRATE dataset video</a>
        </video>
        <Action href={video} icon="external">Open dataset video</Action>
      </section>

      <section className="detail-section">
        <h2>How we collected and analysed the data</h2>
        <div className="prose">
          <p>NARRATE pairs on-road multi-sensor capture with participant questionnaires and span-level situational-awareness labels. It includes camera, LiDAR, GNSS, IMU, telemetry, and natural language explanations from driving in Australia.</p>
          <p>I designed and ran the field study and built Python pipelines to synchronise and clean the data and split it by participant. I benchmarked RoBERTa, CLIP, T5, and BERT on perception and anticipation tasks.</p>
        </div>
        <a className="pipeline-image" aria-label="Open full-resolution NARRATE data collection diagram" href={asset('narrate/data_collection.png')}>
          <Image
            alt="NARRATE data collection, questionnaires, and annotation workflow"
            src={asset('narrate/data_collection.webp')}
            width={1800}
            height={695}
            style={{ width: '100%', height: 'auto' }}
          />
        </a>
      </section>

      <section className="detail-section">
        <h2>ECCV 2026 DriveX Workshop</h2>
        <p>I presented NARRATE with Tina Mehraban in Malmö, Sweden, where we discussed how people describe their driving decisions and what automated vehicles can learn from those explanations.</p>
        <div className="about-two-column">
          <figure className="detail-figure">
            <div><Image src={asset('narrate/eccv_1.jpg')} alt="Ashkan and Tina Mehraban presenting the NARRATE poster" fill sizes="(max-width: 640px) 92vw, 44vw" /></div>
            <figcaption>Presenting NARRATE at the DriveX Workshop.</figcaption>
          </figure>
          <figure className="detail-figure">
            <div><Image src={asset('narrate/eccv_2.jpg')} alt="Ashkan and Tina Mehraban outside the ECCV venue" fill sizes="(max-width: 640px) 92vw, 44vw" /></div>
            <figcaption>ECCV 2026 in Malmö, Sweden.</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
