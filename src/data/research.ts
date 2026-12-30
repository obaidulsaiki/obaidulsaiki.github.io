export interface ResearchPublication {
  id: string;
  title: string;
  /** One plain line on what the paper does. */
  summary: string;
  type: 'Journal' | 'Conference';
  venue: string;
  location?: string | null;
  publisher: 'IEEE' | 'ACM' | 'Springer Nature' | 'Elsevier' | 'Frontiers' | 'Wiley' | 'MDPI';
  /** Journals carry their quartile. Conferences are marked International, with no letter rank. */
  level: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'International' | 'Unranked' | 'Predatory';
  /**
   * Journal figures, each labelled with what it measures. Only call a figure an
   * impact factor if Clarivate's Journal Citation Reports lists it for that journal.
   */
  metrics?: { value: string; label: string }[];
  status: 'working' | 'submitted' | 'under review' | 'accepted' | 'presented' | 'published';
  year: number;
  authorPosition: '1st Author' | '2nd Author' | '3rd Author' | 'Co-Author';
  contributionShare?: '60%+' | 'Supporting';
  authors: string;
  authorList: string[];
  category:
    | 'Computer Vision & Medical Imaging'
    | 'Biomedical Signal Processing'
    | 'NLP & Speech Processing'
    | 'Clinical AI & Healthcare'
    | 'Agriculture & Environmental AI'
    | 'Applied Machine Learning & Analytics';
  abstract: string;
  contributions: string[];
  keywords: string[];
  tags: string[];
  impactBadge?: string | null;
  url?: string | null;
  doi?: string | null;
  pid?: string | null;
  codeUrl?: string | null;
  datasetUrl?: string | null;
  /** Details used to build the APA, IEEE and BibTeX citations in lib/citations.ts. */
  cite: {
    /** Sentence case, as APA and IEEE style ask for. */
    title: string;
    /** "Family, Given", in the published order. */
    authors: string[];
    /** Official journal or conference name. */
    source: string;
    pages?: string;
    place?: string;
  };
  /** Only list services where the paper, or its journal, has been confirmed. */
  indexedIn: string[];
}

export const researchPublications: ResearchPublication[] = [
  {
    "id": "stroke-prediction-using-ensemble-machine-and-2025-1",
    "title": "Stroke Prediction Using Ensemble Machine and Deep Learning Models",
    "summary": "A comparison of ensemble machine learning and deep learning for early stroke screening.",
    "type": "Journal",
    "venue": "Biomedical Materials and Devices (BMD)",
    "location": null,
    "publisher": "Springer Nature",
    "level": "Q1",
    "metrics": [
      { "value": "0.760", "label": "SJR 2025" },
      { "value": "6.71", "label": "Citations per paper (Scopus, 2 years)" }
    ],
    "status": "published",
    "year": 2025,
    "authorPosition": "3rd Author",
    "authors": "Md. Samiul Alom, Rajib Kumar Halder, Obaidul Haque, Saikat Kumar Gain, Md. Alamin Talukder, Fahim Shakil Tamim, Nusrat Jahan, Tamanna Tabassum, Fatema Akter, Faisal Imran, Rakib Hossen",
    "authorList": [
      "Md. Samiul Alom",
      "Rajib Kumar Halder",
      "Obaidul Haque",
      "Saikat Kumar Gain",
      "Md. Alamin Talukder",
      "Fahim Shakil Tamim",
      "Nusrat Jahan",
      "Tamanna Tabassum",
      "Fatema Akter",
      "Faisal Imran",
      "Rakib Hossen"
    ],
    "category": "Clinical AI & Healthcare",
    "impactBadge": "Springer Nature, Q1 journal",
    "abstract": "An empirical clinical investigation formulating Stroke Prediction Using Ensemble Machine and Deep Learning Models. Benchmarks supervised machine learning classifiers, deep neural architectures, and ensemble stacking strategies across structured clinical risk cohorts to support interpretable early stroke screening.",
    "contributions": [
      "Designed and formulated the core Stroke Prediction Using Ensemble Machine and Deep Learning Models computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Stroke Prediction",
      "Ensemble Learning",
      "Clinical AI",
      "Explainable AI (XAI)"
    ],
    "tags": [
      "Stroke Prediction",
      "Ensemble Learning",
      "Clinical AI",
      "Explainable AI (XAI)"
    ],
    "url": "https://link.springer.com/article/10.1007/s44174-025-00521-z",
    "doi": "10.1007/s44174-025-00521-z",
    "pid": null,
    "cite": {
      "title": "Stroke prediction using ensemble machine and deep learning models",
      "authors": [
        "Alom, Md. Samiul",
        "Halder, Rajib Kumar",
        "Haque, Obaidul",
        "Gain, Saikat Kumar",
        "Talukder, Md. Alamin",
        "Tamim, Fahim Shakil",
        "Jahan, Nusrat",
        "Tabassum, Tamanna",
        "Akter, Fatema",
        "Imran, Faisal",
        "Hossen, Rakib"
      ],
      "source": "Biomedical Materials & Devices"
    },
    "indexedIn": [
      "Scopus",
      "Chemical Abstracts",
      "EBSCO",
      "ProQuest",
      "Dimensions",
      "Google Scholar"
    ],
    "contributionShare": "Supporting"
  },
  {
    "id": "automated-classification-of-alzheimers-diseas-2026-2",
    "title": "Automated Classification of Alzheimer’s Disease Stages from Brain MRI",
    "summary": "Deep learning that grades the stage of Alzheimer’s disease from brain scans.",
    "type": "Journal",
    "venue": "Discover Neuroscience",
    "location": null,
    "publisher": "Springer Nature",
    "level": "Q2",
    "metrics": [
      { "value": "0.727", "label": "SJR 2025" },
      { "value": "4.0", "label": "2023 impact factor, as Neural Development" }
    ],
    "status": "under review",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Ferdaus Anam Jibon, Utpal Kanti Das, A. H. M. Kamal, Gahangir Hossain",
    "authorList": [
      "Obaidul Haque",
      "Ferdaus Anam Jibon",
      "Utpal Kanti Das",
      "A. H. M. Kamal",
      "Gahangir Hossain"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "Springer Nature, Q2 journal",
    "abstract": "A comprehensive empirical and clinical investigation formulating Automated Classification of Alzheimer’s Disease Stages from Brain MRI. Benchmarks advanced neural architectures and ensemble models across multi-cohort clinical datasets, isolating salient biomarkers with post-hoc interpretability.",
    "contributions": [
      "Designed and formulated the core Automated Classification of Alzheimer’s Disease Stages from Brain MRI computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Brain MRI",
      "Alzheimer’s Classification",
      "Medical Imaging",
      "Deep Learning"
    ],
    "tags": [
      "Brain MRI",
      "Alzheimer’s Classification",
      "Medical Imaging",
      "Deep Learning"
    ],
    "url": "https://submission.springernature.com/submission-details/206af546-4eb9-4815-ac1e-99737f0407c1",
    "doi": null,
    "pid": null,
    "cite": {
      "title": "Automated classification of Alzheimer’s disease stages from brain MRI",
      "authors": [
        "Haque, Obaidul",
        "Jibon, Ferdaus Anam",
        "Das, Utpal Kanti",
        "Kamal, A. H. M.",
        "Hossain, Gahangir"
      ],
      "source": "Discover Neuroscience"
    },
    "indexedIn": [
      "Web of Science (SCIE)",
      "Scopus",
      "DOAJ",
      "BIOSIS"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "a-dynamic-hyperedge-evolution-and-interaction-2026-52",
    "title": "A Dynamic Hyperedge Evolution and Interaction Lineage Memory Network for EEG Seizure Detection",
    "summary": "A hypergraph network with memory that follows how EEG channels interact over time to detect seizures.",
    "type": "Journal",
    "venue": "Biomedical Signal Processing and Control",
    "location": null,
    "publisher": "Elsevier",
    "level": "Q1",
    "metrics": [
      {
        "value": "1.336",
        "label": "SJR 2025"
      }
    ],
    "status": "under review",
    "year": 2026,
    "authorPosition": "3rd Author",
    "authors": "Md. Shadman Sakib, Ferdaus Anam Jibon, Obaidul Haque, Mohammad Motiur Rahman",
    "authorList": [
      "Md. Shadman Sakib",
      "Ferdaus Anam Jibon",
      "Obaidul Haque",
      "Mohammad Motiur Rahman"
    ],
    "category": "Biomedical Signal Processing",
    "impactBadge": "Elsevier, Q1 journal",
    "abstract": "A hypergraph network with memory that follows how EEG channels interact over time to detect seizures.",
    "contributions": [],
    "keywords": [
      "EEG Signals",
      "Seizure Detection",
      "Hypergraph Networks",
      "Memory Networks"
    ],
    "tags": [
      "EEG Signals",
      "Seizure Detection",
      "Hypergraph Networks",
      "Memory Networks"
    ],
    "url": null,
    "doi": null,
    "pid": null,
    "cite": {
      "title": "A dynamic hyperedge evolution and interaction lineage memory network for EEG seizure detection",
      "authors": [
        "Sakib, Md. Shadman",
        "Jibon, Ferdaus Anam",
        "Haque, Obaidul",
        "Rahman, Mohammad Motiur"
      ],
      "source": "Biomedical Signal Processing and Control"
    },
    "indexedIn": [
      "Web of Science (SCIE)",
      "Scopus"
    ]
  },
  {
    "id": "a-morphology-driven-dynamic-graph-attention-2026-53",
    "title": "A Morphology-Driven Dynamic Graph Attention Network for Binary EEG Epileptic Seizure Classification",
    "summary": "A graph attention network that uses the shape of EEG waves to separate seizure from non-seizure recordings.",
    "type": "Journal",
    "venue": "Brain Sciences",
    "location": null,
    "publisher": "MDPI",
    "level": "Q2",
    "metrics": [
      {
        "value": "3.4",
        "label": "Impact factor 2025"
      }
    ],
    "status": "under review",
    "year": 2026,
    "authorPosition": "3rd Author",
    "authors": "Md. Shadman Sakib, Ferdaus Anam Jibon, Obaidul Haque, Mohammad Motiur Rahman",
    "authorList": [
      "Md. Shadman Sakib",
      "Ferdaus Anam Jibon",
      "Obaidul Haque",
      "Mohammad Motiur Rahman"
    ],
    "category": "Biomedical Signal Processing",
    "impactBadge": "MDPI, Q2 journal",
    "abstract": "A graph attention network that uses the shape of EEG waves to separate seizure from non-seizure recordings.",
    "contributions": [],
    "keywords": [
      "EEG Signals",
      "Epileptic Seizure",
      "Graph Attention Networks",
      "Biomedical Signals"
    ],
    "tags": [
      "EEG Signals",
      "Epileptic Seizure",
      "Graph Attention Networks",
      "Biomedical Signals"
    ],
    "url": null,
    "doi": null,
    "pid": null,
    "cite": {
      "title": "A morphology-driven dynamic graph attention network for binary EEG epileptic seizure classification",
      "authors": [
        "Sakib, Md. Shadman",
        "Jibon, Ferdaus Anam",
        "Haque, Obaidul",
        "Rahman, Mohammad Motiur"
      ],
      "source": "Brain Sciences"
    },
    "indexedIn": [
      "Web of Science (SCIE)",
      "Scopus",
      "PubMed",
      "PMC",
      "Embase"
    ]
  },
  {
    "id": "a-comprehensive-approach-to-fetal-health-pred-2024-12",
    "title": "A Comprehensive Approach to Fetal Health Prediction Using Machine Learning and Ensemble Models",
    "summary": "Ensemble machine learning that sorts fetal health risk from cardiotocography features.",
    "type": "Conference",
    "venue": "IEEE International Conference on Computer and Information Technology (ICCIT)",
    "location": "Cox's Bazar, Bangladesh",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2024,
    "authorPosition": "3rd Author",
    "authors": "Md. Samiul Alom, A.S.M. Shakil Ahamed, Obaidul Haque",
    "authorList": [
      "Md. Samiul Alom",
      "A.S.M. Shakil Ahamed",
      "Obaidul Haque"
    ],
    "category": "Clinical AI & Healthcare",
    "impactBadge": "IEEE international conference",
    "abstract": "Investigates ensemble machine learning classifiers for automated fetal health risk stratification using cardiotocography features, benchmarking tree-based boosting and stacking models for clinical decision support.",
    "contributions": [
      "Designed and formulated the core A Comprehensive Approach to Fetal Health Prediction Using Machine Learning and Ensemble Models computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Fetal Health",
      "Cardiotocography",
      "Ensemble Learning",
      "Clinical AI"
    ],
    "tags": [
      "Fetal Health",
      "Cardiotocography",
      "Ensemble Learning",
      "Clinical AI"
    ],
    "url": "https://ieeexplore.ieee.org/abstract/document/11022051/",
    "doi": "10.1109/ICCIT64611.2024.11022051",
    "pid": "473",
    "cite": {
      "title": "A comprehensive approach to fetal health prediction using machine learning and ensemble models",
      "authors": [
        "Alom, Md. Samiul",
        "Shakil Ahamed, A.S.M.",
        "Haque, Obaidul"
      ],
      "source": "2024 27th International Conference on Computer and Information Technology (ICCIT)",
      "pages": "2345-2350",
      "place": "Cox's Bazar, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "Supporting"
  },
  {
    "id": "banglabert-bilstm-a-novel-hybrid-architecture-2025-13",
    "title": "BanglaBERT-BiLSTM: A Novel Hybrid Architecture for Multiclass Mental Health Classification in Bengali Social Media Text",
    "summary": "BanglaBERT joined with a BiLSTM to classify mental health categories in Bengali social media posts.",
    "type": "Conference",
    "venue": "IEEE International Conference on Computer and Information Technology (ICCIT)",
    "location": "Cox's Bazar, Bangladesh",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2025,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Ashraful Hossain, Mariha Tabassum, Rajib Khan, Fahim Shakil Tamim",
    "authorList": [
      "Obaidul Haque",
      "Ashraful Hossain",
      "Mariha Tabassum",
      "Rajib Khan",
      "Fahim Shakil Tamim"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Addresses low-resource linguistic challenges through BanglaBERT-BiLSTM. Utilizes specialized pre-trained transformer embeddings, contextual semantic representations, and interpretable attention weights evaluated on novel annotated corpora.",
    "contributions": [
      "Designed and formulated the core BanglaBERT-BiLSTM computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "BanglaBERT",
      "BiLSTM",
      "Bengali NLP",
      "Mental Health Classification"
    ],
    "tags": [
      "BanglaBERT",
      "BiLSTM",
      "Bengali NLP",
      "Mental Health Classification"
    ],
    "url": "https://ieeexplore.ieee.org/abstract/document/11490465/",
    "doi": "10.1109/ICCIT68739.2025.11490465",
    "pid": "1590",
    "cite": {
      "title": "BanglaBERT-BiLSTM: A novel hybrid architecture for multiclass mental health classification in Bengali social media text",
      "authors": [
        "Haque, Obaidul",
        "Hossain, Ashraful",
        "Tabassum, Mariha",
        "Khan, Rajib",
        "Tamim, Fahim Shakil"
      ],
      "source": "2025 28th International Conference on Computer and Information Technology (ICCIT)",
      "pages": "3958-3963",
      "place": "Cox's Bazar, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "a-unified-soft-voting-ensemble-model-for-bang-2025-14",
    "title": "A Unified Soft Voting Ensemble Model for Bangla SMS Spam Detection Using a Novel Annotated Dataset",
    "summary": "A soft voting ensemble that detects Bangla SMS spam, with a new annotated dataset.",
    "type": "Conference",
    "venue": "IEEE International Conference on Computer and Information Technology (ICCIT)",
    "location": "Cox's Bazar, Bangladesh",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2025,
    "authorPosition": "3rd Author",
    "authors": "Md. Rashedul Islam Rifat, S.M. Abu Talha Shihab, Obaidul Haque, Naeem Mia",
    "authorList": [
      "Md. Rashedul Islam Rifat",
      "S.M. Abu Talha Shihab",
      "Obaidul Haque",
      "Naeem Mia"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Addresses low-resource linguistic challenges through A Unified Soft Voting Ensemble Model for Bangla SMS Spam Detection Using a Novel Annotated Dataset. Utilizes specialized pre-trained transformer embeddings, contextual semantic representations, and interpretable attention weights evaluated on novel annotated corpora.",
    "contributions": [
      "Designed and formulated the core A Unified Soft Voting Ensemble Model for Bangla SMS Spam Detection Using a Novel Annotated Dataset computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Bengali NLP",
      "SMS Spam Detection",
      "Soft Voting Ensemble",
      "Dataset Curation"
    ],
    "tags": [
      "Bengali NLP",
      "SMS Spam Detection",
      "Soft Voting Ensemble",
      "Dataset Curation"
    ],
    "url": "https://ieeexplore.ieee.org/abstract/document/11490383/",
    "doi": "10.1109/ICCIT68739.2025.11490383",
    "pid": "373",
    "cite": {
      "title": "A unified soft voting ensemble model for Bangla SMS spam detection using a novel annotated dataset",
      "authors": [
        "Islam, Md. Rashedul",
        "Shihab, S.M. Abu Talha",
        "Haque, Obaidul",
        "Mia, Naeem"
      ],
      "source": "2025 28th International Conference on Computer and Information Technology (ICCIT)",
      "pages": "783-788",
      "place": "Cox's Bazar, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "marinejformer-a-saliency-aware-multi-axis-vis-2026-30",
    "title": "MarineJFormer: A Saliency-Aware Multi-Axis Vision Transformer for Underwater Marine Species Recognition",
    "summary": "A vision transformer that recognises marine species in murky, colour-shifted underwater images.",
    "type": "Conference",
    "venue": "ACM International Conference on Computing Advancements (ICCA)",
    "location": "AIUB, Dhaka",
    "publisher": "ACM",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Mst. Moushin Anjum, Obaidul Haque, Sheekar Banerjee, Mst. Fathama Akter Nesat, Ishtiak Al Mamoon",
    "authorList": [
      "Mst. Moushin Anjum",
      "Obaidul Haque",
      "Sheekar Banerjee",
      "Mst. Fathama Akter Nesat",
      "Ishtiak Al Mamoon"
    ],
    "category": "Agriculture & Environmental AI",
    "impactBadge": "ACM international conference",
    "abstract": "Proposes MarineJFormer, a saliency-aware multi-axis Vision Transformer engineered for underwater marine species recognition under turbidity, color attenuation, and complex aquatic illumination.",
    "contributions": [
      "Designed and formulated the core MarineJFormer computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Vision Transformers",
      "Saliency Attention",
      "Marine Species Recognition",
      "Computer Vision"
    ],
    "tags": [
      "Vision Transformers",
      "Saliency Attention",
      "Marine Species Recognition",
      "Computer Vision"
    ],
    "url": null,
    "doi": null,
    "pid": "936",
    "cite": {
      "title": "MarineJFormer: A saliency-aware multi-axis vision transformer for underwater marine species recognition",
      "authors": [
        "Anjum, Mst. Moushin",
        "Haque, Obaidul",
        "Banerjee, Sheekar",
        "Nesat, Mst. Fathama Akter",
        "Al Mamoon, Ishtiak"
      ],
      "source": "ACM International Conference on Computing Advancements (ICCA)",
      "place": "Dhaka, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "obais-mamba-kernel-invariant-anatomical-state-2026-31",
    "title": "OBAIS-Mamba: Kernel-Invariant Anatomical State Learning for Dose-Robust Low-Dose CT Reconstruction",
    "summary": "A state-space (Mamba) model that reconstructs low-dose CT scans across dose levels and scanner kernels.",
    "type": "Conference",
    "venue": "ACM International Conference on Computing Advancements (ICCA)",
    "location": "AIUB, Dhaka",
    "publisher": "ACM",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Abu Bakar Rakib, Ferdaus Anam Jibon, Tania Akter Setu, Afrin Jahan Chowdhury, Abrar Rakin",
    "authorList": [
      "Obaidul Haque",
      "Abu Bakar Rakib",
      "Ferdaus Anam Jibon",
      "Tania Akter Setu",
      "Afrin Jahan Chowdhury",
      "Abrar Rakin"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "ACM international conference",
    "abstract": "Investigates linear-time state-space architectures (Mamba) applied to OBAIS-Mamba, achieving continuous state transitions and robust contextual representations under noisy domain conditions while maintaining superior computational efficiency over quadratic self-attention baselines.",
    "contributions": [
      "Designed and formulated the core OBAIS-Mamba computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Mamba SSM",
      "Low-Dose CT",
      "Image Reconstruction",
      "Medical Imaging"
    ],
    "tags": [
      "Mamba SSM",
      "Low-Dose CT",
      "Image Reconstruction",
      "Medical Imaging"
    ],
    "url": null,
    "doi": null,
    "pid": "938",
    "cite": {
      "title": "OBAIS-Mamba: Kernel-invariant anatomical state learning for dose-robust low-dose CT reconstruction",
      "authors": [
        "Haque, Obaidul",
        "Rakib, Abu Bakar",
        "Jibon, Ferdaus Anam",
        "Setu, Tania Akter",
        "Chowdhury, Afrin Jahan",
        "Rakin, Abrar"
      ],
      "source": "ACM International Conference on Computing Advancements (ICCA)",
      "place": "Dhaka, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "ag-t5-a-lightweight-memory-hub-transformer-fo-2026-32",
    "title": "AG-T5: A Lightweight Memory Hub Transformer for Efficient Abstractive Summarization",
    "summary": "A lightweight T5 transformer with a memory hub for abstractive text summarization.",
    "type": "Conference",
    "venue": "IEEE International Conference on Computing, Applications and Systems (COMPAS)",
    "location": "University of Dhaka",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Abrar Rakin, Mariha Tabassum, Dr. Md. Abdul Awal",
    "authorList": [
      "Obaidul Haque",
      "Abrar Rakin",
      "Mariha Tabassum",
      "Dr. Md. Abdul Awal"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Proposes AG-T5, a lightweight memory-hub T5 transformer architecture designed for parameter-efficient abstractive text summarization while maintaining strong semantic coherence across benchmark corpora.",
    "contributions": [
      "Designed and formulated the core AG-T5 computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Abstractive Summarization",
      "T5 Transformer",
      "Memory Hub Attention",
      "NLP"
    ],
    "tags": [
      "Abstractive Summarization",
      "T5 Transformer",
      "Memory Hub Attention",
      "NLP"
    ],
    "url": "https://ieeexplore.ieee.org/document/11834025/",
    "doi": "10.1109/COMPAS72317.2026.11834025",
    "pid": "635",
    "cite": {
      "title": "AG-T5: A lightweight memory hub transformer for efficient abstractive summarization",
      "authors": [
        "Haque, Obaidul",
        "Rakin, Abrar",
        "Tabassum, Mariha",
        "Awal, Md. Abdul"
      ],
      "source": "2026 IEEE 3rd International Conference on Computing, Applications and Systems (COMPAS)",
      "pages": "1-6",
      "place": "Dhaka, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "explainable-multimodal-fusion-of-ecg-signals-2026-33",
    "title": "Explainable Multimodal Fusion of ECG Signals and Clinical Narratives for Automated Heart Disease Classification",
    "summary": "ECG signals and clinical notes read together to classify heart disease, with explanations.",
    "type": "Conference",
    "venue": "IEEE International Conference on Computing, Applications and Systems (COMPAS)",
    "location": "University of Dhaka",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "3rd Author",
    "authors": "Abu Bakar Rakib, Ferdaus Anam Jibon, Obaidul Haque, Afsana Akter Lija, Dr. Md. Ashraful Islam",
    "authorList": [
      "Abu Bakar Rakib",
      "Ferdaus Anam Jibon",
      "Obaidul Haque",
      "Afsana Akter Lija",
      "Dr. Md. Ashraful Islam"
    ],
    "category": "Biomedical Signal Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Presents an end-to-end deep learning framework for Explainable Multimodal Fusion of ECG Signals and Clinical Narratives for Automated Heart Disease Classification. Integrates advanced temporal feature extraction and frequency-domain decomposition to capture subtle physiological transitions across multi-channel recording setups with rigorous cross-validation.",
    "contributions": [
      "Designed and formulated the core Explainable Multimodal Fusion of ECG Signals and Clinical Narratives for Automated Heart Disease Classification computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "ECG Signals",
      "Multimodal Fusion",
      "Heart Disease",
      "Explainable AI (XAI)"
    ],
    "tags": [
      "ECG Signals",
      "Multimodal Fusion",
      "Heart Disease",
      "Explainable AI (XAI)"
    ],
    "url": "https://ieeexplore.ieee.org/document/11834259/",
    "doi": "10.1109/COMPAS72317.2026.11834259",
    "pid": "652",
    "cite": {
      "title": "Explainable multimodal fusion of ECG signals and clinical narratives for automated heart disease classification",
      "authors": [
        "Rakib, Abu Bakar",
        "Anam Jibon, Ferdaus",
        "Haque, Obaidul",
        "Lija, Afsana Akter",
        "Ashraful Islam, Md."
      ],
      "source": "2026 IEEE 3rd International Conference on Computing, Applications and Systems (COMPAS)",
      "pages": "1-6",
      "place": "Dhaka, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "efficientmswin-a-yolo-guided-multi-scale-swin-2026-34",
    "title": "EfficientMSwin: A YOLO-Guided Multi-Scale Swin Transformer for Fine-Grained Malaria Cell Stage Classification",
    "summary": "YOLO guides a multi-scale Swin Transformer that tells malaria cell stages apart.",
    "type": "Conference",
    "venue": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
    "location": "Pabna, Bangladesh",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Mariha Tabassum, Ferdaus Anam Jibon, Tania Akter Setu, Shah Mostofa Tariquzzaman",
    "authorList": [
      "Obaidul Haque",
      "Mariha Tabassum",
      "Ferdaus Anam Jibon",
      "Tania Akter Setu",
      "Shah Mostofa Tariquzzaman"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "IEEE international conference",
    "abstract": "A comprehensive empirical and clinical investigation formulating EfficientMSwin. Benchmarks advanced neural architectures and ensemble models across multi-cohort clinical datasets, isolating salient biomarkers with post-hoc interpretability.",
    "contributions": [
      "Designed and formulated the core EfficientMSwin computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Swin Transformer",
      "YOLO",
      "Malaria Cell Classification",
      "Medical Imaging"
    ],
    "tags": [
      "Swin Transformer",
      "YOLO",
      "Malaria Cell Classification",
      "Medical Imaging"
    ],
    "url": null,
    "doi": null,
    "pid": "521",
    "cite": {
      "title": "EfficientMSwin: A YOLO-guided multi-scale Swin Transformer for fine-grained malaria cell stage classification",
      "authors": [
        "Haque, Obaidul",
        "Tabassum, Mariha",
        "Jibon, Ferdaus Anam",
        "Setu, Tania Akter",
        "Tariquzzaman, Shah Mostofa"
      ],
      "source": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
      "place": "Pabna, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "how-much-prosody-is-enough-compact-prosody-bo-2026-35",
    "title": "How Much Prosody Is Enough? Compact Prosody Bottlenecks for Lightweight Text-to-Speech",
    "summary": "A study of how little prosody information a lightweight text-to-speech model needs to sound natural.",
    "type": "Conference",
    "venue": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
    "location": "Pabna, Bangladesh",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Abrar Rakin, Ferdaus Anam Jibon, Esrat Nourin, Mohshina Sultana",
    "authorList": [
      "Obaidul Haque",
      "Abrar Rakin",
      "Ferdaus Anam Jibon",
      "Esrat Nourin",
      "Mohshina Sultana"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Investigates compact prosody bottleneck representations for lightweight Text-to-Speech synthesis, quantifying how much prosodic conditioning is needed to preserve speech naturalness and expressiveness at low parameter budgets.",
    "contributions": [
      "Designed and formulated the core How Much Prosody Is Enough? Compact Prosody Bottlenecks for Lightweight Text-to-Speech computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Text-to-Speech",
      "Prosody Modeling",
      "Speech Synthesis",
      "Lightweight AI"
    ],
    "tags": [
      "Text-to-Speech",
      "Prosody Modeling",
      "Speech Synthesis",
      "Lightweight AI"
    ],
    "url": null,
    "doi": null,
    "pid": "545",
    "cite": {
      "title": "How much prosody is enough? Compact prosody bottlenecks for lightweight text-to-speech",
      "authors": [
        "Haque, Obaidul",
        "Rakin, Abrar",
        "Jibon, Ferdaus Anam",
        "Nourin, Esrat",
        "Sultana, Mohshina"
      ],
      "source": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
      "place": "Pabna, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "vit-dominant-gated-efficient-hybrid-network-f-2026-36",
    "title": "ViT-Dominant Gated Efficient Hybrid Network for Jute Leaf Disease Classification",
    "summary": "A gated hybrid network, led by a vision transformer, that classifies jute leaf diseases.",
    "type": "Conference",
    "venue": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
    "location": "Pabna, Bangladesh",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Abu Bakar Rakib, Obaidul Haque, Ferdaus Anam Jibon, Dr. Md. Ashraful Islam, Md. Mahamudul Hasan Rahad",
    "authorList": [
      "Abu Bakar Rakib",
      "Obaidul Haque",
      "Ferdaus Anam Jibon",
      "Dr. Md. Ashraful Islam",
      "Md. Mahamudul Hasan Rahad"
    ],
    "category": "Agriculture & Environmental AI",
    "impactBadge": "IEEE international conference",
    "abstract": "Proposes a robust computer vision and pattern recognition pipeline for ViT-Dominant Gated Efficient Hybrid Network for Jute Leaf Disease Classification. Integrates adaptive frequency regularization and multi-scale visual feature fusion to deliver accurate, field-deployable diagnostics under variable illumination and environmental noise.",
    "contributions": [
      "Designed and formulated the core ViT-Dominant Gated Efficient Hybrid Network for Jute Leaf Disease Classification computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Vision Transformers",
      "Jute Leaf Disease",
      "Plant Pathology",
      "Hybrid CNN-ViT"
    ],
    "tags": [
      "Vision Transformers",
      "Jute Leaf Disease",
      "Plant Pathology",
      "Hybrid CNN-ViT"
    ],
    "url": null,
    "doi": null,
    "pid": "545",
    "cite": {
      "title": "ViT-dominant gated efficient hybrid network for jute leaf disease classification",
      "authors": [
        "Rakib, Abu Bakar",
        "Haque, Obaidul",
        "Jibon, Ferdaus Anam",
        "Islam, Md. Ashraful",
        "Rahad, Md. Mahamudul Hasan"
      ],
      "source": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
      "place": "Pabna, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "from-perception-to-reconstruction-type-aware-2026-37",
    "title": "From Perception to Reconstruction: Type-Aware Semantic Color Priors for Color Vision Deficiency",
    "summary": "Colour reconstruction that restores contrast for people with each type of colour vision deficiency.",
    "type": "Conference",
    "venue": "IEEE RAAICON",
    "location": "JUST, Jessore",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Abu Bakar Rakib, Obaidul Haque, Abrar Rakin, Ferdaus Anam Jibon, Rafat Ara, Esrat Nourin",
    "authorList": [
      "Abu Bakar Rakib",
      "Obaidul Haque",
      "Abrar Rakin",
      "Ferdaus Anam Jibon",
      "Rafat Ara",
      "Esrat Nourin"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "IEEE international conference",
    "abstract": "Introduces a type-aware semantic color prior framework to reconstruct perceptual contrast and semantic discriminability for individuals with Color Vision Deficiency across protanopia, deuteranopia, and tritanopia conditions.",
    "contributions": [
      "Designed and formulated the core From Perception to Reconstruction computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Color Vision Deficiency",
      "Semantic Color Priors",
      "Image Reconstruction",
      "Assistive Vision"
    ],
    "tags": [
      "Color Vision Deficiency",
      "Semantic Color Priors",
      "Image Reconstruction",
      "Assistive Vision"
    ],
    "url": null,
    "doi": null,
    "pid": "521",
    "cite": {
      "title": "From perception to reconstruction: Type-aware semantic color priors for color vision deficiency",
      "authors": [
        "Rakib, Abu Bakar",
        "Haque, Obaidul",
        "Rakin, Abrar",
        "Jibon, Ferdaus Anam",
        "Ara, Rafat",
        "Nourin, Esrat"
      ],
      "source": "IEEE International Conference on Robotics, Automation, Artificial-Intelligence and Internet-of-Things (RAAICON)",
      "place": "Jashore, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "gad-net-an-interpretable-deep-learning-framew-2026-38",
    "title": "GAD-Net: An Interpretable Deep Learning Framework for Automated Diabetic Retinopathy Screening in Smart Healthcare",
    "summary": "An interpretable deep learning framework for diabetic retinopathy screening.",
    "type": "Conference",
    "venue": "IEEE RAAICON",
    "location": "JUST, Jessore",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Abrar Rakin, Obaidul Haque, Md Istiak Ahamed, Dr. Md. Ashraful Islam, Ferdaus Anam Jibon, Abu Bakar Rakib",
    "authorList": [
      "Abrar Rakin",
      "Obaidul Haque",
      "Md Istiak Ahamed",
      "Dr. Md. Ashraful Islam",
      "Ferdaus Anam Jibon",
      "Abu Bakar Rakib"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "IEEE international conference",
    "abstract": "A comprehensive empirical and clinical investigation formulating GAD-Net. Benchmarks advanced neural architectures and ensemble models across multi-cohort clinical datasets, isolating salient biomarkers with post-hoc interpretability.",
    "contributions": [
      "Designed and formulated the core GAD-Net computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Diabetic Retinopathy",
      "Fundus Imaging",
      "Medical Imaging",
      "Explainable AI (XAI)"
    ],
    "tags": [
      "Diabetic Retinopathy",
      "Fundus Imaging",
      "Medical Imaging",
      "Explainable AI (XAI)"
    ],
    "url": null,
    "doi": null,
    "pid": "545",
    "cite": {
      "title": "GAD-Net: An interpretable deep learning framework for automated diabetic retinopathy screening in smart healthcare",
      "authors": [
        "Rakin, Abrar",
        "Haque, Obaidul",
        "Ahamed, Md Istiak",
        "Islam, Md. Ashraful",
        "Jibon, Ferdaus Anam",
        "Rakib, Abu Bakar"
      ],
      "source": "IEEE International Conference on Robotics, Automation, Artificial-Intelligence and Internet-of-Things (RAAICON)",
      "place": "Jashore, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "adaptive-multimodal-fusion-of-chest-x-ray-ima-2026-39",
    "title": "Adaptive Multimodal Fusion of Chest X-ray Images and Structured Radiology Reports for Pneumonia Classification",
    "summary": "Chest X-rays and structured radiology reports combined to classify pneumonia.",
    "type": "Conference",
    "venue": "IEEE BECITHCON",
    "location": "IUBAT, Dhaka",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Ferdaus Anam Jibon, Mariha Tabassum, Esrat Nourin, Dr. Md. Ashraful Islam",
    "authorList": [
      "Obaidul Haque",
      "Ferdaus Anam Jibon",
      "Mariha Tabassum",
      "Esrat Nourin",
      "Dr. Md. Ashraful Islam"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "IEEE international conference",
    "abstract": "A comprehensive empirical and clinical investigation formulating Adaptive Multimodal Fusion of Chest X-ray Images and Structured Radiology Reports for Pneumonia Classification. Benchmarks advanced neural architectures and ensemble models across multi-cohort clinical datasets, isolating salient biomarkers with post-hoc interpretability.",
    "contributions": [
      "Designed and formulated the core Adaptive Multimodal Fusion of Chest X-ray Images and Structured Radiology Reports for Pneumonia Classification computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Chest X-Ray",
      "Multimodal Fusion",
      "Pneumonia Detection",
      "Medical Imaging"
    ],
    "tags": [
      "Chest X-Ray",
      "Multimodal Fusion",
      "Pneumonia Detection",
      "Medical Imaging"
    ],
    "url": null,
    "doi": null,
    "pid": "620",
    "cite": {
      "title": "Adaptive multimodal fusion of chest X-ray images and structured radiology reports for pneumonia classification",
      "authors": [
        "Haque, Obaidul",
        "Jibon, Ferdaus Anam",
        "Tabassum, Mariha",
        "Nourin, Esrat",
        "Islam, Md. Ashraful"
      ],
      "source": "IEEE International Conference on Biomedical Engineering, Computer and Information Technology for Health (BECITHCON)",
      "place": "Dhaka, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "a-morphology-aware-hybrid-framework-for-cervi-2026-40",
    "title": "A Morphology-Aware Hybrid Framework for Cervical Cell Classification",
    "summary": "A hybrid framework that uses cell shape and structure to classify cervical cells.",
    "type": "Conference",
    "venue": "IEEE BECITHCON",
    "location": "IUBAT, Dhaka",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Kazi Lamia Sinja Sunjida, Ferdaus Anam Jibon, Sonia Afroz, Afsana Akter Lija",
    "authorList": [
      "Obaidul Haque",
      "Kazi Lamia Sinja Sunjida",
      "Ferdaus Anam Jibon",
      "Sonia Afroz",
      "Afsana Akter Lija"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "IEEE international conference",
    "abstract": "A comprehensive empirical and clinical investigation formulating A Morphology-Aware Hybrid Framework for Cervical Cell Classification. Benchmarks advanced neural architectures and ensemble models across multi-cohort clinical datasets, isolating salient biomarkers with post-hoc interpretability.",
    "contributions": [
      "Designed and formulated the core A Morphology-Aware Hybrid Framework for Cervical Cell Classification computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Cervical Cell Classification",
      "Cytopathology",
      "Hybrid CNN-ViT",
      "Medical Imaging"
    ],
    "tags": [
      "Cervical Cell Classification",
      "Cytopathology",
      "Hybrid CNN-ViT",
      "Medical Imaging"
    ],
    "url": null,
    "doi": null,
    "pid": "622",
    "cite": {
      "title": "A morphology-aware hybrid framework for cervical cell classification",
      "authors": [
        "Haque, Obaidul",
        "Sunjida, Kazi Lamia Sinja",
        "Jibon, Ferdaus Anam",
        "Afroz, Sonia",
        "Lija, Afsana Akter"
      ],
      "source": "IEEE International Conference on Biomedical Engineering, Computer and Information Technology for Health (BECITHCON)",
      "place": "Dhaka, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "attention-enhanced-efficientnet-b3-for-automa-2026-41",
    "title": "Attention-Enhanced EfficientNet-B3 for Automated Tuberculosis Screening Using Chest Radiographs",
    "summary": "EfficientNet-B3 with attention for tuberculosis screening from chest X-rays.",
    "type": "Conference",
    "venue": "IEEE BECITHCON",
    "location": "IUBAT, Dhaka",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Abrar Rakin, Anay Kumer Ghosh, Abu Bakar Rakib, Snaholata Mondal",
    "authorList": [
      "Obaidul Haque",
      "Abrar Rakin",
      "Anay Kumer Ghosh",
      "Abu Bakar Rakib",
      "Snaholata Mondal"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "IEEE international conference",
    "abstract": "A comprehensive empirical and clinical investigation formulating Attention-Enhanced EfficientNet-B3 for Automated Tuberculosis Screening Using Chest Radiographs. Benchmarks advanced neural architectures and ensemble models across multi-cohort clinical datasets, isolating salient biomarkers with post-hoc interpretability.",
    "contributions": [
      "Designed and formulated the core Attention-Enhanced EfficientNet-B3 for Automated Tuberculosis Screening Using Chest Radiographs computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Tuberculosis Screening",
      "Chest Radiographs",
      "EfficientNet",
      "Attention Mechanisms"
    ],
    "tags": [
      "Tuberculosis Screening",
      "Chest Radiographs",
      "EfficientNet",
      "Attention Mechanisms"
    ],
    "url": null,
    "doi": null,
    "pid": "633",
    "cite": {
      "title": "Attention-enhanced EfficientNet-B3 for automated tuberculosis screening using chest radiographs",
      "authors": [
        "Haque, Obaidul",
        "Rakin, Abrar",
        "Ghosh, Anay Kumer",
        "Rakib, Abu Bakar",
        "Mondal, Snaholata"
      ],
      "source": "IEEE International Conference on Biomedical Engineering, Computer and Information Technology for Health (BECITHCON)",
      "place": "Dhaka, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "an-interpretable-dual-lead-cnn-transformer-hy-2026-42",
    "title": "An Interpretable Dual-Lead CNN-Transformer Hybrid Framework for ECG Arrhythmia Classification with Gradient-Based Explainability",
    "summary": "A CNN and a Transformer read two ECG leads together, and gradients show which beats drove the decision.",
    "type": "Conference",
    "venue": "IEEE SPICSCON",
    "location": "BAUET, Natore",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Ferdaus Anam Jibon, Abu Bakar Rakib, Md. Abdur Rahim, Rafat Ara, Mariha Tabassum",
    "authorList": [
      "Obaidul Haque",
      "Ferdaus Anam Jibon",
      "Abu Bakar Rakib",
      "Md. Abdur Rahim",
      "Rafat Ara",
      "Mariha Tabassum"
    ],
    "category": "Biomedical Signal Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Presents an end-to-end deep learning framework for An Interpretable Dual-Lead CNN-Transformer Hybrid Framework for ECG Arrhythmia Classification with Gradient-Based Explainability. Integrates advanced temporal feature extraction and frequency-domain decomposition to capture subtle physiological transitions across multi-channel recording setups with rigorous cross-validation.",
    "contributions": [
      "Designed and formulated the core An Interpretable Dual-Lead CNN-Transformer Hybrid Framework for ECG Arrhythmia Classification with Gradient-Based Explainability computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "ECG Arrhythmia",
      "CNN-Transformer",
      "Biomedical Signals",
      "Explainable AI (XAI)"
    ],
    "tags": [
      "ECG Arrhythmia",
      "CNN-Transformer",
      "Biomedical Signals",
      "Explainable AI (XAI)"
    ],
    "url": null,
    "doi": null,
    "pid": "404",
    "cite": {
      "title": "An interpretable dual-lead CNN-transformer hybrid framework for ECG arrhythmia classification with gradient-based explainability",
      "authors": [
        "Haque, Obaidul",
        "Jibon, Ferdaus Anam",
        "Rakib, Abu Bakar",
        "Rahim, Md. Abdur",
        "Ara, Rafat",
        "Tabassum, Mariha"
      ],
      "source": "IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON)",
      "place": "Natore, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "a-region-aware-adaptive-ecg-enhancement-frame-2026-43",
    "title": "A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction",
    "summary": "ECG enhancement that adapts to each region of the signal and preserves the shape of the heartbeat.",
    "type": "Conference",
    "venue": "IEEE SPICSCON",
    "location": "BAUET, Natore",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Mariha Tabassum, Obaidul Haque, Ferdaus Anam Jibon, Md. Abdur Rahim",
    "authorList": [
      "Mariha Tabassum",
      "Obaidul Haque",
      "Ferdaus Anam Jibon",
      "Md. Abdur Rahim"
    ],
    "category": "Biomedical Signal Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Presents an end-to-end deep learning framework for A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction. Integrates advanced temporal feature extraction and frequency-domain decomposition to capture subtle physiological transitions across multi-channel recording setups with rigorous cross-validation.",
    "contributions": [
      "Designed and formulated the core A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "ECG Enhancement",
      "Signal Denoising",
      "Morphology Preservation",
      "Biomedical Signals"
    ],
    "tags": [
      "ECG Enhancement",
      "Signal Denoising",
      "Morphology Preservation",
      "Biomedical Signals"
    ],
    "url": null,
    "doi": null,
    "pid": "409",
    "cite": {
      "title": "A region-aware adaptive ECG enhancement framework for robust morphology-preserving signal reconstruction",
      "authors": [
        "Tabassum, Mariha",
        "Haque, Obaidul",
        "Jibon, Ferdaus Anam",
        "Rahim, Md. Abdur"
      ],
      "source": "IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON)",
      "place": "Natore, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  },
  {
    "id": "explainable-stacking-machine-learning-ensembl-2026-44",
    "title": "Explainable Stacking Machine Learning Ensemble Model for Liver Disease Prediction",
    "summary": "A stacking ensemble for early liver disease prediction that explains which features mattered.",
    "type": "Conference",
    "venue": "IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)",
    "location": "RUET, Rajshahi",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Md. Samiul Alom, Ferdaus Anam Jibon, Saikat Kumar Gain, Md. Mahbub Alam, Md Abdul Ahad Linkon, Nazmul Hasan Shouvo",
    "authorList": [
      "Obaidul Haque",
      "Md. Samiul Alom",
      "Ferdaus Anam Jibon",
      "Saikat Kumar Gain",
      "Md. Mahbub Alam",
      "Md Abdul Ahad Linkon",
      "Nazmul Hasan Shouvo"
    ],
    "category": "Clinical AI & Healthcare",
    "impactBadge": "IEEE international conference",
    "abstract": "Formulates an explainable stacking machine learning ensemble for early liver disease prediction, benchmarking gradient boosting and meta-learning pipelines with post-hoc feature attribution.",
    "contributions": [
      "Designed and formulated the core Explainable Stacking Machine Learning Ensemble Model for Liver Disease Prediction computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Liver Disease Prediction",
      "Ensemble Stacking",
      "Explainable AI (XAI)",
      "Clinical AI"
    ],
    "tags": [
      "Liver Disease Prediction",
      "Ensemble Stacking",
      "Explainable AI (XAI)",
      "Clinical AI"
    ],
    "url": "https://ieeexplore.ieee.org/document/11429201/",
    "doi": "10.1109/ICECTE69292.2026.11429201",
    "pid": "344",
    "cite": {
      "title": "Explainable stacking machine learning ensemble model for liver disease prediction",
      "authors": [
        "Haque, Obaidul",
        "Alom, Md. Samiul",
        "Jibon, Ferdaus Anam",
        "Gain, Saikat Kumar",
        "Alum, Md. Mahabub",
        "Linkon, Md. Abdul Ahad",
        "Shouvo, Nazmul Hasan"
      ],
      "source": "2026 5th International Conference on Electrical, Computer & Telecommunication Engineering (ICECTE)",
      "pages": "1-6",
      "place": "Rajshahi, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "sentiment-analysis-of-youtube-comments-on-the-2026-45",
    "title": "Sentiment Analysis of YouTube Comments on the Russia–Ukraine Conflict: A Comparative Study of Machine Learning and Transformer-Based Approaches",
    "summary": "Classical machine learning and transformers compared on the sentiment of YouTube comments about the war.",
    "type": "Conference",
    "venue": "IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)",
    "location": "RUET, Rajshahi",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "3rd Author",
    "authors": "Abu Bakar Rakib, Md. Mahbub Alam, Obaidul Haque, Snaholata Mondal",
    "authorList": [
      "Abu Bakar Rakib",
      "Md. Mahbub Alam",
      "Obaidul Haque",
      "Snaholata Mondal"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Conducts a comparative study of classical machine learning models and pre-trained transformer architectures for sentiment classification across public YouTube discourse surrounding the Russia–Ukraine conflict.",
    "contributions": [
      "Designed and formulated the core Sentiment Analysis of YouTube Comments on the Russia–Ukraine Conflict computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Sentiment Analysis",
      "Transformers",
      "Social Media NLP",
      "Machine Learning"
    ],
    "tags": [
      "Sentiment Analysis",
      "Transformers",
      "Social Media NLP",
      "Machine Learning"
    ],
    "url": "https://ieeexplore.ieee.org/document/11429242/",
    "doi": "10.1109/ICECTE69292.2026.11429242",
    "pid": "939",
    "cite": {
      "title": "Sentiment analysis of YouTube comments on the Russia–Ukraine conflict: A comparative study of machine learning and transformer-based approaches",
      "authors": [
        "Rakib, Abu Bakar",
        "Alum, Md. Mahbub",
        "Haque, Obaidul",
        "Mondal, Snaholata"
      ],
      "source": "2026 5th International Conference on Electrical, Computer & Telecommunication Engineering (ICECTE)",
      "pages": "1-6",
      "place": "Rajshahi, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "bangla-semantic-analysis-using-transformer-ba-2026-46",
    "title": "Bangla Semantic analysis using Transformer-Based BanglaBERT model",
    "summary": "A transformer-based BanglaBERT model for semantic analysis of Bangla text.",
    "type": "Conference",
    "venue": "IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)",
    "location": "RUET, Rajshahi",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Saikat Kumar Gain, Obaidul Haque, Rifat Hossain, A.S.M. Shakil Ahamed",
    "authorList": [
      "Saikat Kumar Gain",
      "Obaidul Haque",
      "Rifat Hossain",
      "A.S.M. Shakil Ahamed"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Addresses low-resource linguistic challenges through Bangla Semantic analysis using Transformer-Based BanglaBERT model. Utilizes specialized pre-trained transformer embeddings, contextual semantic representations, and interpretable attention weights evaluated on novel annotated corpora.",
    "contributions": [
      "Designed and formulated the core Bangla Semantic analysis using Transformer-Based BanglaBERT model computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "BanglaBERT",
      "Semantic Analysis",
      "Bengali NLP",
      "Transformers"
    ],
    "tags": [
      "BanglaBERT",
      "Semantic Analysis",
      "Bengali NLP",
      "Transformers"
    ],
    "url": "https://ieeexplore.ieee.org/document/11429239/",
    "doi": "10.1109/ICECTE69292.2026.11429239",
    "pid": "996",
    "cite": {
      "title": "Bangla semantic analysis using a transformer-based BanglaBERT model",
      "authors": [
        "Gain, Saikat Kumar",
        "Haque, Obaidul",
        "Hossain, Rifat",
        "Ahamed, A. S. M. Shakil"
      ],
      "source": "2026 5th International Conference on Electrical, Computer & Telecommunication Engineering (ICECTE)",
      "pages": "1-6",
      "place": "Rajshahi, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "a-hybrid-stacking-based-framework-for-multicl-2026-47",
    "title": "A Hybrid Stacking-Based Framework for Multiclass Road Accident Severity Prediction with Interpretable SHAP Analysis",
    "summary": "A stacking ensemble that predicts road accident severity, with SHAP showing the main risk factors.",
    "type": "Conference",
    "venue": "IEEE QPAIN",
    "location": "CUET, Chittagong",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Maksuda Akter, Obaidul Haque, Mariha Tabassum, Rajib Khan",
    "authorList": [
      "Maksuda Akter",
      "Obaidul Haque",
      "Mariha Tabassum",
      "Rajib Khan"
    ],
    "category": "Applied Machine Learning & Analytics",
    "impactBadge": "IEEE international conference",
    "abstract": "Presents a hybrid stacking ensemble framework for multiclass road accident severity prediction, pairing predictive classification performance with interpretable SHAP attribution analysis to surface key crash risk factors.",
    "contributions": [
      "Designed and formulated the core A Hybrid Stacking-Based Framework for Multiclass Road Accident Severity Prediction with Interpretable SHAP Analysis computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Road Accident Severity",
      "Ensemble Stacking",
      "SHAP",
      "Explainable AI (XAI)"
    ],
    "tags": [
      "Road Accident Severity",
      "Ensemble Stacking",
      "SHAP",
      "Explainable AI (XAI)"
    ],
    "url": "https://ieeexplore.ieee.org/document/11546473/",
    "doi": "10.1109/QPAIN69676.2026.11546473",
    "pid": "4648",
    "cite": {
      "title": "A hybrid stacking-based framework for multiclass road accident severity prediction with interpretable SHAP analysis",
      "authors": [
        "Akter, Maksuda",
        "Haque, Obaidul",
        "Tabassum, Mariha",
        "Khan, Rajib"
      ],
      "source": "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)",
      "pages": "1-6",
      "place": "Chittagong, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "aspect-based-sentiment-analysis-of-bangladesh-2026-48",
    "title": "Aspect-Based Sentiment Analysis of Bangladeshi IT Service Reviews Using Transformer Architectures and Post-Hoc interpretability",
    "summary": "Transformers that find the sentiment on each aspect of Bangladeshi IT service reviews, with explanations.",
    "type": "Conference",
    "venue": "IEEE QPAIN",
    "location": "CUET, Chittagong",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "3rd Author",
    "authors": "Rajib Khan, Abu Bakar Rakib, Obaidul Haque, Mariha Tabassum, Md Saidur Rahman, Maksuda Akter",
    "authorList": [
      "Rajib Khan",
      "Abu Bakar Rakib",
      "Obaidul Haque",
      "Mariha Tabassum",
      "Md Saidur Rahman",
      "Maksuda Akter"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Addresses low-resource linguistic challenges through Aspect-Based Sentiment Analysis of Bangladeshi IT Service Reviews Using Transformer Architectures and Post-Hoc interpretability. Utilizes specialized pre-trained transformer embeddings, contextual semantic representations, and interpretable attention weights evaluated on novel annotated corpora.",
    "contributions": [
      "Designed and formulated the core Aspect-Based Sentiment Analysis of Bangladeshi IT Service Reviews Using Transformer Architectures and Post-Hoc interpretability computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Aspect-Based Sentiment",
      "Transformers",
      "Explainable AI (XAI)",
      "NLP"
    ],
    "tags": [
      "Aspect-Based Sentiment",
      "Transformers",
      "Explainable AI (XAI)",
      "NLP"
    ],
    "url": "https://ieeexplore.ieee.org/document/11545946/",
    "doi": "10.1109/QPAIN69676.2026.11545946",
    "pid": "4696",
    "cite": {
      "title": "Aspect-based sentiment analysis of Bangladeshi IT service reviews using transformer architectures and post-hoc interpretability",
      "authors": [
        "Khan, Rajib",
        "Rakib, Abu Bakar",
        "Haque, Obaidul",
        "Tabassum, Mariha",
        "Rahman, Md Saidur",
        "Akter, Maksuda"
      ],
      "source": "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)",
      "pages": "1-6",
      "place": "Chittagong, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "emotion-aware-token-reweighting-for-aspect-ba-2026-49",
    "title": "Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text",
    "summary": "Token reweighting that helps a model detect the emotion tied to each aspect of a Bangla text.",
    "type": "Conference",
    "venue": "IEEE QPAIN",
    "location": "CUET, Chittagong",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Mariha Tabassum, Obaidul Haque, Rajib Khan, Md Saidur Rahman, Maksuda Akter",
    "authorList": [
      "Mariha Tabassum",
      "Obaidul Haque",
      "Rajib Khan",
      "Md Saidur Rahman",
      "Maksuda Akter"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Addresses low-resource linguistic challenges through Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text. Utilizes specialized pre-trained transformer embeddings, contextual semantic representations, and interpretable attention weights evaluated on novel annotated corpora.",
    "contributions": [
      "Designed and formulated the core Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Emotion Detection",
      "Token Reweighting",
      "Bengali NLP",
      "Aspect-Based NLP"
    ],
    "tags": [
      "Emotion Detection",
      "Token Reweighting",
      "Bengali NLP",
      "Aspect-Based NLP"
    ],
    "url": "https://ieeexplore.ieee.org/document/11546152/",
    "doi": "10.1109/QPAIN69676.2026.11546152",
    "pid": "4671",
    "cite": {
      "title": "Emotion-aware token reweighting for aspect-based emotion detection in Bangla text",
      "authors": [
        "Tabassum, Mariha",
        "Haque, Obaidul",
        "Khan, Rajib",
        "Rahman, Md Saidur",
        "Akter, Maksuda"
      ],
      "source": "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)",
      "pages": "1-6",
      "place": "Chittagong, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "transformer-based-sentence-reconstruction-fro-2026-50",
    "title": "Transformer-Based Sentence Reconstruction from Jumbled Words: A Comparative Evaluation Against Sequence Models",
    "summary": "Transformers compared with sequence models at rebuilding a sentence from jumbled words.",
    "type": "Conference",
    "venue": "IEEE QPAIN",
    "location": "CUET, Chittagong",
    "publisher": "IEEE",
    "level": "International",
    "status": "published",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Abu Bakar Rakib, Obaidul Haque, Md. Samiul Alom, Md Nazir Ahmed",
    "authorList": [
      "Abu Bakar Rakib",
      "Obaidul Haque",
      "Md. Samiul Alom",
      "Md Nazir Ahmed"
    ],
    "category": "NLP & Speech Processing",
    "impactBadge": "IEEE international conference",
    "abstract": "Addresses low-resource linguistic challenges through Transformer-Based Sentence Reconstruction from Jumbled Words. Utilizes specialized pre-trained transformer embeddings, contextual semantic representations, and interpretable attention weights evaluated on novel annotated corpora.",
    "contributions": [
      "Designed and formulated the core Transformer-Based Sentence Reconstruction from Jumbled Words computational architecture.",
      "Evaluated performance rigorously across benchmark datasets with comparative baseline validation.",
      "Demonstrated superior accuracy, domain robustness, and practical deployability."
    ],
    "keywords": [
      "Sentence Reconstruction",
      "Transformers",
      "Sequence Modeling",
      "NLP"
    ],
    "tags": [
      "Sentence Reconstruction",
      "Transformers",
      "Sequence Modeling",
      "NLP"
    ],
    "url": "https://ieeexplore.ieee.org/document/11545863/",
    "doi": "10.1109/QPAIN69676.2026.11545863",
    "pid": "1220",
    "cite": {
      "title": "Transformer-based sentence reconstruction from jumbled words: A comparative evaluation against sequence models",
      "authors": [
        "Rakib, Abu Bakar",
        "Haque, Obaidul",
        "Alom, Md. Samiul",
        "Ahmed, Md Nazir"
      ],
      "source": "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)",
      "pages": "1-6",
      "place": "Chittagong, Bangladesh"
    },
    "indexedIn": [
      "IEEE Xplore",
      "Crossref",
      "Semantic Scholar",
      "OpenAlex"
    ],
    "contributionShare": "60%+"
  },
  {
    "id": "an-explainable-two-stage-deep-learning-fram-2026-51",
    "title": "An Explainable Two-Stage Deep Learning Framework for Bone Region Classification and Fracture Detection with Localization on the FracAtlas Dataset",
    "summary": "A two-stage pipeline that identifies the bone region, then detects and locates fractures in X-rays.",
    "type": "Conference",
    "venue": "IEEE International Conference on Sustainable Technologies for Industry 5.0 (STI)",
    "location": "Green University, Dhaka",
    "publisher": "IEEE",
    "level": "International",
    "status": "presented",
    "year": 2026,
    "authorPosition": "2nd Author",
    "authors": "Abu Bakar Rakib, Obaidul Haque, Md Istiak Ahamed, Dr. Md. Ashraful Islam, Abrar Rakin, Esrat Nourin, Ferdaus Anam Jibon",
    "authorList": [
      "Abu Bakar Rakib",
      "Obaidul Haque",
      "Md Istiak Ahamed",
      "Dr. Md. Ashraful Islam",
      "Abrar Rakin",
      "Esrat Nourin",
      "Ferdaus Anam Jibon"
    ],
    "category": "Computer Vision & Medical Imaging",
    "impactBadge": "IEEE international conference",
    "abstract": "Proposes an explainable two-stage deep learning pipeline for automated bone region classification and fracture detection with localization on the FracAtlas musculoskeletal radiograph dataset, combining coarse anatomical routing with localized lesion explainability.",
    "contributions": [
      "Designed and formulated the two-stage deep learning architecture for bone region routing and fracture localization on FracAtlas.",
      "Evaluated classification and localization performance rigorously across benchmark anatomical splits with comparative baseline validation.",
      "Integrated explainability maps to support interpretable radiographic fracture screening."
    ],
    "keywords": [
      "Fracture Detection",
      "FracAtlas",
      "Medical Imaging",
      "Explainable AI (XAI)"
    ],
    "tags": [
      "Fracture Detection",
      "FracAtlas",
      "Medical Imaging",
      "Explainable AI (XAI)"
    ],
    "url": null,
    "doi": null,
    "pid": "404",
    "cite": {
      "title": "An explainable two-stage deep learning framework for bone region classification and fracture detection with localization on the FracAtlas dataset",
      "authors": [
        "Rakib, Abu Bakar",
        "Haque, Obaidul",
        "Ahamed, Md Istiak",
        "Islam, Md. Ashraful",
        "Rakin, Abrar",
        "Nourin, Esrat",
        "Jibon, Ferdaus Anam"
      ],
      "source": "IEEE International Conference on Sustainable Technologies for Industry 5.0 (STI)",
      "place": "Dhaka, Bangladesh"
    },
    "indexedIn": [],
    "contributionShare": "60%+"
  }
];

export const highlightedPapers: ResearchPublication[] = researchPublications;

/** Where a presented conference paper will be listed once its publisher releases the proceedings. */
export const upcomingIndexes: Partial<Record<ResearchPublication['publisher'], string[]>> = {
  IEEE: ['IEEE Xplore', 'Crossref', 'Semantic Scholar', 'OpenAlex'],
  ACM: ['ACM Digital Library', 'Crossref', 'Semantic Scholar', 'OpenAlex'],
};

/** "Q1 journal" or "International conference", in place of bare codes. */
export const describeRank = (paper: ResearchPublication) => `${paper.level} ${paper.type.toLowerCase()}`;

const countWhere = (test: (paper: ResearchPublication) => boolean) =>
  String(researchPublications.filter(test).length);

/** Counted from the list above, so changing a paper's status updates every total on the site. */
export const publicationOverviewStats = {
  totalPapers: String(researchPublications.length),
  firstAuthorCount: countWhere((paper) => paper.authorPosition === '1st Author'),
  primaryContributorCount: countWhere((paper) => paper.contributionShare === '60%+'),
  publishedCount: countWhere((paper) => paper.status === 'published'),
  presentedCount: countWhere((paper) => paper.status === 'presented'),
  underReviewCount: countWhere((paper) => paper.status === 'under review'),
  venues: 'ACM, IEEE, Springer Nature'
};
