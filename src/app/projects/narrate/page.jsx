import Image from 'next/image';
import Bibtex from '../../../components/bibtex';
import { Action, PageHeading, PhotoFigure } from '../../../components/portfolio';
import { asset, profile, publications } from '../../../lib/portfolio';

const [, , paperTitle, , , paper, poster] = publications[0];
const video = '/asset/video/NARRATE.mp4';
const sample = asset('narrate/narrate_sample.webp');
const datasetDoi = 'https://doi.org/10.25912/RDF_1786669427992';
const datasetRepository = 'https://github.com/ashkan-zadeh/NARRATE';

export const metadata = {
  title: 'NARRATE Driving Dataset',
  description: 'NARRATE pairs real-world Australian driving data with human explanations across 2,050 annotated events.',
  alternates: { canonical: '/projects/narrate/' },
};

const metrics = [
  ['2,050', 'Annotated events'],
  ['35', 'Drivers'],
  ['5', 'Sensor and data streams'],
  ['ECCV 2026', 'DriveX Workshop archival track'],
];

const modalities = [
  ['Four camera views', 'Synchronised clips from front, front-left, front-right, and rear cameras.'],
  ['LiDAR point clouds', 'Three-dimensional recordings stored as ROS bags.'],
  ['GNSS, IMU, and vehicle telemetry', 'Motion and positioning data, including speed and acceleration.'],
  ['Driver explanations', 'Natural language collected during the drive or in video-cued post-drive interviews.'],
];

const annotations = [
  'Driver action',
  'Scenario category',
  'Situational awareness (SA1–SA3)',
  'In-vehicle explanation',
  'Post-drive explanation',
  'Speed',
  'Acceleration',
  'Event timestamp',
  'Explanation source',
  'Grammar quality',
];

const datasetFolders = `NARRATE/
├── front_camera/       Forward-facing centre clips
├── front_left_camera/  Forward-left clips
├── front_right_camera/ Forward-right clips
├── rear_camera/        Rear-facing clips
├── metadata_json/      Per-event annotations and telemetry
└── sensor_bags/        LiDAR recordings`;

const citation = `@article{yousefizadeh2026narrate,
  title   = {${paperTitle}},
  author  = {Yousefi Zadeh, Ashkan and Zhu, Zishuo and Li, Xiaomeng and
             Rakotonirainy, Andry and Glaser, Sebastien and Schroeter, Ronald
             and Delhomme, Patricia and Mehraban, Zahra},
  year    = {2026},
  note    = {ECCV 2026, DriveX Workshop}
}`;

export default function Narrate() {
  return (
    <div className="shell inner-page">
      <Action href="/projects/" icon={null}>← All projects</Action>
      <PageHeading eyebrow="Dataset · ECCV 2026 DriveX Workshop" title="NARRATE">
        <p>A Multimodal Real-World Australian Driving Dataset for Human-Centred Explanations in Automated Driving.</p>
        <div className="actions">
          <Action href="#dataset-access" variant="primary">Request dataset access</Action>
          <Action href={paper} icon="external" variant="secondary">Read the preprint</Action>
          <Action href={poster} icon="external" variant="secondary">View poster</Action>
        </div>
      </PageHeading>

      <dl className="dataset-metrics">
        {metrics.map(([value, label]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>

      <section className="detail-section" id="dataset-showcase">
        <h2>Dataset showcase</h2>
        <p>Five annotated driving events with multimodal sensor data and natural language explanations.</p>
        <video className="embed-video" controls playsInline preload="none" poster={sample}>
          <source src={video} type="video/mp4" />
          <a href={video}>Watch the NARRATE dataset video</a>
        </video>
        <div className="section-links">
          <Action href={video} icon="external">Open dataset video</Action>
          <Action href={asset('narrate/narrate_sample.png')} icon="external">View full-resolution dataset examples</Action>
        </div>
      </section>

      <section className="detail-section">
        <h2>How we collected and analysed the data</h2>
        <div className="prose">
          <p>QUT collected NARRATE on public roads in central Brisbane through the <a href={profile.centreUrl}>ARC Training Centre for Automated Vehicles in Rural and Remote Regions</a>. Experienced drivers and driving instructors explained their actions during the drive or in video-cued interviews afterwards.</p>
          <p>I designed and ran the field study and built Python pipelines to synchronise and clean the data and split it by participant. I benchmarked RoBERTa, CLIP, T5, and BERT on perception and anticipation tasks.</p>
        </div>
        <a className="pipeline-image" aria-label="Open full-resolution NARRATE data collection diagram" href={asset('narrate/data_collection.png')}>
          <Image
            alt="NARRATE data collection, questionnaires, and annotation workflow"
            src={asset('narrate/data_collection.webp')}
            width={1800}
            height={695}
            loading="lazy"
            style={{ width: '100%', height: 'auto' }}
          />
        </a>
      </section>

      <section className="detail-section">
        <h2>Sensor and data modalities</h2>
        <dl className="about-two-column dataset-modalities">
          {modalities.map(([title, description]) => (
            <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
          ))}
        </dl>
      </section>

      <section className="detail-section">
        <h2>Annotation schema</h2>
        <p>Each event records the driver’s action and scenario context. Span-level labels identify which parts of an explanation describe perception, comprehension, or anticipation.</p>
        <ul className="tag-list">{annotations.map((label) => <li key={label}>{label}</li>)}</ul>
      </section>

      <section className="detail-section">
        <h2>Dataset structure</h2>
        <p>The mediated-access release uses anonymised event identifiers to connect camera clips, per-event JSON metadata, and sensor recordings.</p>
        <pre className="code-block"><code>{datasetFolders}</code></pre>
      </section>

      <section className="detail-section" id="dataset-access">
        <h2>Dataset access</h2>
        <p>QUT Research Data Finder provides mediated access to the dataset. The GitHub repository contains documentation, file structure, and usage notes.</p>
        <div className="actions">
          <Action href={datasetDoi} icon="external" variant="primary">QUT Research Data Finder</Action>
          <Action href={datasetRepository} icon="external" variant="secondary">Documentation on GitHub</Action>
        </div>
      </section>

      <section className="detail-section">
        <h2>ECCV 2026 DriveX Workshop</h2>
        <p>I presented NARRATE with Tina Mehraban in Malmö, Sweden, where we discussed how people describe their driving decisions and what automated vehicles can learn from those explanations.</p>
        <div className="about-two-column">
          <PhotoFigure photo="narrate/eccv_1.jpg" alt="Ashkan and Tina Mehraban presenting the NARRATE poster" caption="Presenting NARRATE at the DriveX Workshop." />
          <PhotoFigure photo="narrate/eccv_2.jpg" alt="Ashkan and Tina Mehraban outside the ECCV venue" caption="ECCV 2026 in Malmö, Sweden." />
        </div>
      </section>

      <section className="detail-section" id="citation">
        <h2>Citation</h2>
        <p>If you use NARRATE in your research, please cite the paper.</p>
        <Bibtex citation={citation} />
      </section>

      <section className="detail-section">
        <h2>Acknowledgements</h2>
        <p>Queensland University of Technology and the Australian Research Council Discovery Project (DP220102598) supported this research.</p>
      </section>
    </div>
  );
}
