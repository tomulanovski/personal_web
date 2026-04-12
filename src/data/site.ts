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
  tagline: "ML Research Engineer · MSc @ Tel Aviv University",
  url: "https://tomulanovski.com",
  description:
    "Personal site of Tom Ulanovski — ML research engineer working on graph-based methods for LLM embeddings and computational phylogenetics.",
  email: "tom.ulanovski@gmail.com",
  phone: "+972547663341",
  github: "https://github.com/tomulanovski",
  linkedin: "https://linkedin.com/in/tom-ulanovski",
  cvPath: "/cv_research_engineer.pdf",
  repoUrl: "https://github.com/tomulanovski/personal-web",

  hero: {
    intro:
      "I'm working at the intersection of machine learning and computational biology, with a focus on graph neural networks and large language models. I build pipelines that let deep learning research translate into real-world impact.",
  },

  about: {
    headshot: "/images/headshot.jpeg",
    paragraphs: [
      "I'm an MSc Computer Science student at Tel Aviv University, where my research sits at the intersection of graph neural networks, large language models, and computational biology. My thesis focuses on deep learning models for polyploid species evolutionary history.",
      "Before TAU, I studied CS at Ben Gurion University (GPA 90.5, 3× Ashalim Program member) and spent most of 2024 as a Junior Data Scientist at RumenEra, building XGBoost models and preprocessing pipelines for multi-modal microbiome data.",
      "I'm open for ML research engineer roles in industry, where research and engineering meet.",
      "Outside of research, I spend a lot of my time with Panda, my dog, who keeps me busy enough outside the lab. When she lets me, I'm into basketball, snowboarding, surfing, and pretty much anything that gets the adrenaline going.",
    ],
  },

  research: [
    {
      title: "Improving LLM Embeddings via Inter-Layer Geometry",
      venue: "ICLR 2026 GRAM Workshop (Tiny Paper Track) · First Author",
      period: "June 2025 – Present",
      summary:
        "A GNN-based method to enhance LLM embeddings for downstream NLP tasks by exploiting the geometry between transformer layers.",
      bullets: [
        "Developed a GNN-based method to enhance LLM embeddings for downstream NLP tasks.",
        "Evaluated on 12 datasets across 9 LLMs, comparing multiple GNN architectures and baselines.",
      ],
      links: [
        { label: "arXiv (full version)", href: "https://arxiv.org/abs/2603.22665" },
      ],
    },
    {
      title: "How Good Are Polyploid Phylogenetic Inference Methods and Can We Do Better?",
      venue: "MSc Thesis · Tel Aviv University (in progress)",
      period: "November 2024 – Present",
      summary:
        "Large-scale benchmarking of polyploid phylogenetic inference methods, using 21 empirical datasets and extensive simulations as ground truth.",
      bullets: [
        "Benchmarked 6 inference methods across 21 empirical datasets.",
        "Ran simulations under 9 evolutionary configurations per dataset, with the empirical datasets serving as ground truth for systematic method evaluation.",
        "Built an automated evaluation pipeline handling preprocessing, method execution, metric computation (edit distance, topology accuracy), and cross-method validation.",
      ],
    },
  ] as ResearchItem[],

  education: [
    {
      degree: "MSc Computer Science",
      school: "Tel Aviv University",
      period: "November 2024 – Present",
      bullets: [
        "Thesis: How Good Are Polyploid Phylogenetic Inference Methods and Can We Do Better?",
        "Coursework: NLP, Deep Learning, ML with Graphs (GNNs), ML for Healthcare.",
      ],
    },
    {
      degree: "B.Sc Computer Science",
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
      role: "Junior Data Scientist",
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
