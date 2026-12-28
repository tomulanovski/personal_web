export type Link = { label: string; href: string };

export type ResearchItem = {
  title: string;
  venue?: string;
  period: string;
  summary: string;
  bullets: string[];
  links?: Link[];
};

export type ExperienceItem = {
  role: string;
  org: string;
  location?: string;
  period: string;
  bullets: string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  bullets: string[];
};

export type SkillGroup = { label: string; items: string[] };

export const site = {
  name: "Tom Ulanovski",
  initials: "TU",
  tagline: "Applied Scientist @ Amazon",
  url: "https://tomulanovski.com",
  description:
    "Personal site of Tom Ulanovski — Applied Scientist at Amazon. Research on LLM representations, graph neural networks, and computational biology.",
  email: "tom.ulanovski@gmail.com",
  phone: "+972547663341",
  github: "https://github.com/tomulanovski",
  linkedin: "https://linkedin.com/in/tom-ulanovski",
  cvPath: "/Tom_Ulanovski_CV.pdf",
  repoUrl: "https://github.com/tomulanovski/personal-web",

  hero: {
    intro:
      "I'm an Applied Scientist at Amazon, working on generative AI for personalization. My research covers graph neural networks, large language model representations, and computational biology.",
  },

  about: {
    headshot: "/images/headshot.jpeg",
    paragraphs: [
      "I'm an Applied Scientist at Amazon in Tel Aviv, where I build generative language models for personalization. I completed my MSc in Computer Science & Bioinformatics at Tel Aviv University, with a thesis on graph neural networks for inferring the evolutionary history of polyploid species.",
      "Before TAU, I studied Computer Science & Bioinformatics at Ben Gurion University (GPA 90.5, 3× Ashalim Program member) and spent most of 2024 as a Data Scientist at RumenEra, building XGBoost models and preprocessing pipelines for multi-modal microbiome data.",
      "Outside of work, I spend a lot of my time with Panda, my dog, who keeps me busy enough. When she lets me, I'm into basketball, snowboarding, surfing, and pretty much anything that gets the adrenaline going.",
    ],
  },

  research: [
    {
      title: "Improving LLM Final Representations with Inter-Layer Geometry",
      venue: "NeurIPS 2026 (Main Track) · Equal first author",
      period: "2026",
      summary:
        "A lightweight graph neural network, Cayley-Encoder, that refines frozen LLM embeddings by exploiting the geometry between layers.",
      bullets: [
        "Evaluated across 13 tasks and 13 LLMs, with accuracy gains of up to 48 percentage points while adding at most 0.1% parameters relative to the LLM.",
        "Outperforms LoRA fine-tuning while the base model stays frozen, and remains effective in few-shot settings.",
        "Earlier version presented at the GRaM Workshop, ICLR 2026.",
      ],
      links: [{ label: "arXiv", href: "https://arxiv.org/abs/2603.22665" }],
    },
    {
      title:
        "How Reliable Are Reconstructions of Complex Polyploid Histories? A Benchmark of Phylogenetic Inference Methods",
      venue: "bioRxiv preprint · First author",
      period: "2026",
      summary:
        "A large-scale benchmark of methods for inferring polyploid phylogenetic networks, on empirical data and extensive simulations.",
      bullets: [
        "Benchmarked five published methods across 12 empirical datasets and 15 simulated evolutionary scenarios built from 21 published networks.",
        "Found substantial disagreement between methods and sharp accuracy loss in specific scenarios.",
        "Developed GRAMPAIter, extending GRAMPA to multiple and nested polyploidization events, and two new measures for comparing phylogenetic networks.",
      ],
      links: [
        { label: "bioRxiv", href: "https://doi.org/10.64898/2026.11.26.769415" },
        { label: "Code", href: "https://github.com/tomulanovski/polyploid-benchmark" },
      ],
    },
  ] as ResearchItem[],

  education: [
    {
      degree: "MSc Computer Science & Bioinformatics",
      school: "Tel Aviv University",
      period: "November 2024 – January 2027",
      bullets: [
        "Thesis: Graph Neural Networks for Polyploid Evolution Inference.",
        "GPA 96.8 / 100 · Fellow, Edmond J. Safra Center for Bioinformatics.",
        "Coursework: NLP, Deep Learning, ML with Graphs (GNNs), ML for Healthcare.",
      ],
    },
    {
      degree: "BSc Computer Science & Bioinformatics",
      school: "Ben Gurion University",
      period: "October 2021 – August 2024",
      bullets: [
        "Thesis: Algorithms for Cluster Preservation Analysis in Adipocyte Subtypes.",
        "GPA 90.5 / 100 · 3× Ashalim Program member (top ~5% of students).",
      ],
    },
  ] as EducationItem[],

  experience: [
    {
      role: "Applied Scientist",
      org: "Amazon",
      location: "Tel Aviv",
      period: "October 2026 – Present",
      bullets: [
        "Build generative language models for the personalization platform, predicting and generating new customer interests at scale.",
        "Deploy and evaluate these models in production, serving millions of users.",
      ],
    },
    {
      role: "Data Scientist",
      org: "RumenEra",
      location: "Beersheba",
      period: "February 2024 – October 2024",
      bullets: [
        "Built a Python preprocessing pipeline to normalize 15,000+ biological features (98% sparsity) using Rarefaction and CLR transformations, significantly improving model stability.",
        "Developed XGBoost models to forecast farm productivity and methane emissions by combining animal health records with multi-modal microbiome DNA data.",
        "Automated data pipelines merging multiple sources; used statistical analysis to quantify financial impact on farm operations.",
      ],
    },
  ] as ExperienceItem[],

  skills: [
    { label: "Languages", items: ["Python", "Java", "C++"] },
    {
      label: "ML / DL",
      items: [
        "PyTorch",
        "PyTorch Geometric",
        "HuggingFace Transformers",
        "Optuna",
      ],
    },
    {
      label: "Infra & Data",
      items: [
        "HPC cluster computing",
        "Large-scale data processing",
        "PostgreSQL",
        "Statistical analysis",
      ],
    },
  ] as SkillGroup[],

  languages: [
    { label: "Hebrew", level: "Native" },
    { label: "English", level: "Fluent" },
    { label: "French", level: "Fluent" },
  ],

  awards: [
    {
      text: "1st Place, BlockchainB7 Challenge",
      image: "/images/blockchain-prize.jpeg",
    },
    { text: "Rhodes Finalist, 2024" },
    { text: "3× Ashalim Program Member (top ~5%)" },
    { text: "Edmond Safra Center for Bioinformatics Scholarship (2×)" },
  ] as { text: string; image?: string }[],
};

export type Site = typeof site;
