export const profile = {
  name: 'Ashkan Yousefi Zadeh',
  email: 'ashkan.zadeh@qut.edu.au',
  location: 'Brisbane, Australia',
  university: 'Queensland University of Technology',
  universityUrl: 'https://www.qut.edu.au/',
  centreUrl: 'https://avr3.org.au/',
  youtube: 'https://www.youtube.com/watch?v=gLMgbKoO8_U',
  skills: ['Machine learning', 'Deep learning', 'Vision-language models', 'NLP', 'Human factors', 'Autonomous vehicles'],
  tools: ['Python', 'PyTorch', 'MongoDB', 'ROS 2', 'PostgreSQL', 'spaCy', 'Redis', 'Elasticsearch', 'Docker'],
  image: '/asset/img/ashkan-profile.jpg',
  portrait: '/asset/img/ashkan-portrait.jpeg',
  cv: '/asset/img/Ashkan_CV_Sept_2026_Job.pdf',
  github: 'https://github.com/ashkan-zadeh',
  linkedin: 'https://linkedin.com/in/ashkan-ysf/',
  scholar: 'https://scholar.google.com/citations?user=6e-KEPoAAAAJ&hl=en&oi=ao',
};

export const asset = (name) => `/asset/img/${name}`;

export const supervisors = [
  [
    "Dr Xiaomeng Li",
    "Principal Supervisor",
    "Human Behaviour, Experimental Design, Data Analysis.",
    "supervisor-xiaomeng-li.jpg",
  ],
  [
    "Prof Andry Rakotonirainy",
    "Supervisor",
    "Intelligent Transport Systems, AI, Human Factors.",
    "supervisor-andry-rakotonirainy.jpg",
  ],
  [
    "Prof Ronald Schroeter",
    "Supervisor",
    "Human-Machine Interaction, Road Safety, Automated Vehicle Design.",
    "supervisor-ronald-schroeter.jpg",
  ],
  [
    "Prof Sebastien Glaser",
    "Supervisor",
    "Intelligent Transport Systems, Automated Vehicle Design, Safety Deployment.",
    "supervisor-sebastien-glaser.png",
  ],
];

export const publications = [
  [
    "2026",
    "ECCV DriveX Workshop",
    "NARRATE: A Multimodal Real-World Australian Driving Dataset for Human-Centred Explanations in Automated Driving",
    "Ashkan Yousefi Zadeh, Zishuo Zhu, Xiaomeng Li, Andry Rakotonirainy, Sebastien Glaser, Ronald Schroeter, Patricia Delhomme, and Zahra Mehraban.",
    "narrate/narrate_sample.webp",
    "https://arxiv.org/abs/2608.14767",
    "/asset/pdf/narrate-poster-drivex.pdf",
  ],
  [
    "2026",
    "Advanced Engineering Informatics, under review",
    "X-Blocks: A Linguistic Knowledge Acquisition Framework for Scenario-Aware Explanations in Automated Vehicles",
    "Ashkan Yousefi Zadeh, Xiaomeng Li, Andry Rakotonirainy, Ronald Schroeter, Sebastien Glaser, and Zishuo Zhu.",
    "xblocks-thumbnail.png",
    "https://arxiv.org/abs/2602.13248",
  ],
  [
    "2026",
    "AHFE IHIET",
    "Explainability in Automated Driving: From Spatial Attention to Human-Centred Reasoning",
    "Andry Rakotonirainy, Ashkan Yousefi Zadeh, Zishuo Zhu, Djamel Benrachou, Mohammed Elhenawy, Sebastien Glaser, Xiaomeng Li, Ronald Schroeter, Melaine Gouillou, and Patricia Delhomme.",
    "xai-av-hero.png",
    "https://doi.org/10.54941/ahfe1008076",
  ],
  [
    "2025",
    "XAI Conference",
    "PsyLingXAV: A Psycholinguistics Design Framework for XAI in Automated Vehicles",
    "Ashkan Yousefi Zadeh, Xiaomeng Li, Andry Rakotonirainy, Ronald Schroeter, and Sebastien Glaser.",
    "psylingxav-thumbnail.png",
    "https://ceur-ws.org/Vol-4017/paper_14.pdf",
    "/asset/pdf/psylingxav-poster.pdf",
  ],
  [
    "2024",
    "IEEE T-ITS",
    "Integrated Intelligent Control Systems for Eco and Safe Driving in Autonomous Vehicles",
    "A. Yousefi Zadeh, A. Jamali, R. Mallipeddi, and H. Khayyam.",
    "ieee-tits-thumbnail.png",
    "https://doi.org/10.1109/TITS.2024.3479332",
  ],
  [
    "2024",
    "EAAI",
    "Fuzzy Adaptive Cruise Control with Model Predictive Control for Automated Driving",
    "Z. Mehraban, A. Yousefi Zadeh, A. Jamali, R. Mallipeddi, and H. Khayyam.",
    "fuzzy-acc-thumbnail.png",
    "https://www.sciencedirect.com/science/article/pii/S0952197624011667",
  ],
];

export const education = [
  ['PhD in Computer Science', profile.university, '2023–present'],
  ['MSc in Mechanical Engineering', 'University of Guilan', '2019–2022'],
  ['BSc in Mechanical Engineering', 'Islamic Azad University', '2013–2018'],
];

export const awards = [
  'IEEE Human-Centric AI Summer School Scholarship, 2024',
  'ARC Postgraduate Research Stipend and QUT Postgraduate Research Award',
  'QUT Runner-up, Visualise Your Thesis Competition, 2023',
];

export const timeline = [
  [
    "Jan 2025 - Present",
    "Automotive CE Applications Technical Committee Member",
    "IEEE Consumer Technology Society.",
  ],
  [
    "Sep 2024 - Present",
    "AdHoc Committee on Autonomous Vehicles",
    "IEEE Vehicular Technology Society.",
  ],
  [
    "Feb 2024 - Present",
    "Tutor",
    "Teaching Computing and Data for Engineers at Queensland University of Technology.",
  ],
  [
    "Jun 2023 - Present",
    "Doctoral Researcher",
    "AVR3, formerly CARRS-Q, Queensland University of Technology.",
  ],
  [
    "Apr 2022 - Present",
    "Peer Reviewer",
    "Reviewing for IEEE Transactions on Intelligent Transportation Systems, IEEE Access, and Transportation Research Part F: Traffic Psychology and Behaviour (Elsevier).",
    ["/asset/pdf/Certificate_TRF_Recognised.pdf", "certificate-trf-1.png"],
  ],
  [
    "Nov 2022 - Mar 2023",
    "Python Developer",
    "Server-side AI project development, deployment, and debugging at HeyvaAI.",
  ],
];

export const projects = [
  {
    id: "narrate",
    name: "NARRATE",
    label: "Dataset / ECCV 2026 DriveX Workshop",
    image: "/asset/img/narrate/narrate_sample.webp",
    href: "/projects/narrate/",
    text:
      "A multimodal real-world Australian driving dataset for human-centred explanations in automated driving: 2,050 annotated events from 35 drivers, cameras, LiDAR, GNSS/IMU, telemetry, and natural language explanations.",
    tags: ["ECCV 2026", "DriveX", "2,050 events", "Multimodal", "Brisbane"],
  },
  {
    id: "x-blocks",
    name: "X-Blocks",
    label: "NLP / VLM generation framework",
    image: "/asset/img/xblocks-thumbnail.png",
    href: "https://arxiv.org/abs/2602.13248",
    text:
      "A linguistic knowledge acquisition framework for scenario-aware explanations in automated vehicles, using dependency parsing, statistical log-odds, multi-LLM annotation, and VLM evaluation.",
    tags: ["spaCy", "GPT-4o", "VLMs", "BLEU/ROUGE", "BERTScore"],
  },
  {
    id: "psylingxav",
    name: "PsyLingXAV",
    label: "XAI 2025",
    image: "/asset/img/psylingxav-thumbnail.png",
    href: "https://ceur-ws.org/Vol-4017/paper_14.pdf",
    text:
      "A psycholinguistics design framework for explainable AI in automated vehicles, connecting explanation content, linguistic form, and human-centred interpretation.",
    tags: ["XAI", "Psycholinguistics", "Human-Centred AI"],
  },
  {
    id: "explainability-in-automated-driving",
    name: "Explainability in Automated Driving",
    label: "AHFE IHIET 2026",
    image: "/asset/img/xai-av-hero.png",
    href: "https://doi.org/10.54941/ahfe1008076",
    text:
      "Research on moving from spatial attention toward human-centred reasoning in automated driving explanations.",
    tags: ["Explainability", "Attention", "Reasoning"],
  },
  {
    id: "eco-and-safe-driving-control",
    name: "Eco and Safe Driving Control",
    label: "IEEE T-ITS 2024",
    image: "/asset/img/ieee-tits-thumbnail.png",
    href: "https://doi.org/10.1109/TITS.2024.3479332",
    text:
      "Integrated intelligent control systems for eco and safe driving in autonomous vehicles.",
    tags: ["IEEE T-ITS", "Control Systems", "Autonomous Vehicles"],
  },
  {
    id: "fuzzy-adaptive-cruise-control",
    name: "Fuzzy Adaptive Cruise Control",
    label: "EAAI 2024",
    image: "/asset/img/fuzzy-acc-thumbnail.png",
    href: "https://www.sciencedirect.com/science/article/pii/S0952197624011667",
    text:
      "Fuzzy adaptive cruise control with model predictive control for automated driving.",
    tags: ["Fuzzy Logic", "MPC", "Automated Driving"],
  },
];
