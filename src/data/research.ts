export interface ResearchPublication {
  id: string;
  title: string;
  type: 'Journal' | 'Conference';
  venue: string;
  location?: string | null;
  publisher: 'IEEE' | 'ACM' | 'Springer Nature' | 'Elsevier' | 'Frontiers' | 'Wiley';
  level: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'A*' | 'A' | 'B' | 'C' | 'Unranked';
  qIf?: string | null;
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
  bibtex: string;
  apa: string;
  ieee: string;
}

export const researchPublications: ResearchPublication[] = [
  {
    "id": "stroke-prediction-using-ensemble-machine-and-2025-1",
    "title": "Stroke Prediction Using Ensemble Machine and Deep Learning Models",
    "type": "Journal",
    "venue": "Biomedical Materials and Devices (BMD)",
    "location": null,
    "publisher": "Springer Nature",
    "level": "Q1",
    "qIf": "Q1-6.71",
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
    "impactBadge": "Springer Nature Q1-6.71",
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
    "bibtex": "@article{alom2025stroke-p,\n  title={Stroke Prediction Using Ensemble Machine and Deep Learning Models},\n  author={Md. Samiul Alom and Rajib Kumar Halder and Obaidul Haque and Saikat Kumar Gain and Md. Alamin Talukder and Fahim Shakil Tamim and Nusrat Jahan and Tamanna Tabassum and Fatema Akter and Faisal Imran and Rakib Hossen},\n  journal={Biomedical Materials and Devices (BMD)},\n  year={2025},\n  publisher={Springer Nature}\n}",
    "apa": "Md. Samiul Alom, Rajib Kumar Halder, Obaidul Haque, Saikat Kumar Gain, Md. Alamin Talukder, Fahim Shakil Tamim, Nusrat Jahan, Tamanna Tabassum, Fatema Akter, Faisal Imran, Rakib Hossen (2025). Stroke Prediction Using Ensemble Machine and Deep Learning Models. Biomedical Materials and Devices (BMD).",
    "ieee": "Md. Samiul Alom, Rajib Kumar Halder, Obaidul Haque, Saikat Kumar Gain, Md. Alamin Talukder, Fahim Shakil Tamim, Nusrat Jahan, Tamanna Tabassum, Fatema Akter, Faisal Imran, Rakib Hossen, \"Stroke Prediction Using Ensemble Machine and Deep Learning Models,\" in Biomedical Materials and Devices (BMD), 2025.",
    "contributionShare": "Supporting"
  },
  {
    "id": "automated-classification-of-alzheimers-diseas-2026-2",
    "title": "Automated Classification of Alzheimer’s Disease Stages from Brain MRI",
    "type": "Journal",
    "venue": "Discover Neuroscience",
    "location": null,
    "publisher": "Springer Nature",
    "level": "Q2",
    "qIf": "Q2-4",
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
    "impactBadge": "Springer Nature Q2-4",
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
    "bibtex": "@article{haque2026automate,\n  title={Automated Classification of Alzheimer’s Disease Stages from Brain MRI},\n  author={Obaidul Haque and Ferdaus Anam Jibon and Utpal Kanti Das and A. H. M. Kamal and Gahangir Hossain},\n  journal={Discover Neuroscience},\n  year={2026},\n  publisher={Springer Nature}\n}",
    "apa": "Obaidul Haque, Ferdaus Anam Jibon, Utpal Kanti Das, A. H. M. Kamal, Gahangir Hossain (2026). Automated Classification of Alzheimer’s Disease Stages from Brain MRI. Discover Neuroscience.",
    "ieee": "Obaidul Haque, Ferdaus Anam Jibon, Utpal Kanti Das, A. H. M. Kamal, Gahangir Hossain, \"Automated Classification of Alzheimer’s Disease Stages from Brain MRI,\" in Discover Neuroscience, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "a-comprehensive-approach-to-fetal-health-pred-2024-12",
    "title": "A Comprehensive Approach to Fetal Health Prediction Using Machine Learning and Ensemble Models",
    "type": "Conference",
    "venue": "IEEE International Conference on Computer and Information Technology (ICCIT)",
    "location": "Cox's Bazar, Bangladesh",
    "publisher": "IEEE",
    "level": "B",
    "qIf": null,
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
    "impactBadge": "IEEE B",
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
    "doi": null,
    "pid": "473",
    "bibtex": "@inproceedings{alom2024a-compre,\n  title={A Comprehensive Approach to Fetal Health Prediction Using Machine Learning and Ensemble Models},\n  author={Md. Samiul Alom and A.S.M. Shakil Ahamed and Obaidul Haque},\n  booktitle={IEEE International Conference on Computer and Information Technology (ICCIT)},\n  year={2024},\n  organization={IEEE}\n}",
    "apa": "Md. Samiul Alom, A.S.M. Shakil Ahamed, Obaidul Haque (2024). A Comprehensive Approach to Fetal Health Prediction Using Machine Learning and Ensemble Models. IEEE International Conference on Computer and Information Technology (ICCIT).",
    "ieee": "Md. Samiul Alom, A.S.M. Shakil Ahamed, Obaidul Haque, \"A Comprehensive Approach to Fetal Health Prediction Using Machine Learning and Ensemble Models,\" in IEEE International Conference on Computer and Information Technology (ICCIT), 2024.",
    "contributionShare": "Supporting"
  },
  {
    "id": "banglabert-bilstm-a-novel-hybrid-architecture-2025-13",
    "title": "BanglaBERT-BiLSTM: A Novel Hybrid Architecture for Multiclass Mental Health Classification in Bengali Social Media Text",
    "type": "Conference",
    "venue": "IEEE International Conference on Computer and Information Technology (ICCIT)",
    "location": "Cox's Bazar, Bangladesh",
    "publisher": "IEEE",
    "level": "B",
    "qIf": null,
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
    "impactBadge": "IEEE B",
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
    "doi": null,
    "pid": "1590",
    "bibtex": "@inproceedings{haque2025banglabe,\n  title={BanglaBERT-BiLSTM: A Novel Hybrid Architecture for Multiclass Mental Health Classification in Bengali Social Media Text},\n  author={Obaidul Haque and Ashraful Hossain and Mariha Tabassum and Rajib Khan and Fahim Shakil Tamim},\n  booktitle={IEEE International Conference on Computer and Information Technology (ICCIT)},\n  year={2025},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Ashraful Hossain, Mariha Tabassum, Rajib Khan, Fahim Shakil Tamim (2025). BanglaBERT-BiLSTM: A Novel Hybrid Architecture for Multiclass Mental Health Classification in Bengali Social Media Text. IEEE International Conference on Computer and Information Technology (ICCIT).",
    "ieee": "Obaidul Haque, Ashraful Hossain, Mariha Tabassum, Rajib Khan, Fahim Shakil Tamim, \"BanglaBERT-BiLSTM: A Novel Hybrid Architecture for Multiclass Mental Health Classification in Bengali Social Media Text,\" in IEEE International Conference on Computer and Information Technology (ICCIT), 2025.",
    "contributionShare": "60%+"
  },
  {
    "id": "a-unified-soft-voting-ensemble-model-for-bang-2025-14",
    "title": "A Unified Soft Voting Ensemble Model for Bangla SMS Spam Detection Using a Novel Annotated Dataset",
    "type": "Conference",
    "venue": "IEEE International Conference on Computer and Information Technology (ICCIT)",
    "location": "Cox's Bazar, Bangladesh",
    "publisher": "IEEE",
    "level": "B",
    "qIf": null,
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
    "impactBadge": "IEEE B",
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
    "doi": null,
    "pid": "373",
    "bibtex": "@inproceedings{rifat2025a-unifie,\n  title={A Unified Soft Voting Ensemble Model for Bangla SMS Spam Detection Using a Novel Annotated Dataset},\n  author={Md. Rashedul Islam Rifat and S.M. Abu Talha Shihab and Obaidul Haque and Naeem Mia},\n  booktitle={IEEE International Conference on Computer and Information Technology (ICCIT)},\n  year={2025},\n  organization={IEEE}\n}",
    "apa": "Md. Rashedul Islam Rifat, S.M. Abu Talha Shihab, Obaidul Haque, Naeem Mia (2025). A Unified Soft Voting Ensemble Model for Bangla SMS Spam Detection Using a Novel Annotated Dataset. IEEE International Conference on Computer and Information Technology (ICCIT).",
    "ieee": "Md. Rashedul Islam Rifat, S.M. Abu Talha Shihab, Obaidul Haque, Naeem Mia, \"A Unified Soft Voting Ensemble Model for Bangla SMS Spam Detection Using a Novel Annotated Dataset,\" in IEEE International Conference on Computer and Information Technology (ICCIT), 2025.",
    "contributionShare": "60%+"
  },
  {
    "id": "marinejformer-a-saliency-aware-multi-axis-vis-2026-30",
    "title": "MarineJFormer: A Saliency-Aware Multi-Axis Vision Transformer for Underwater Marine Species Recognition",
    "type": "Conference",
    "venue": "ACM International Conference on Computing Advancements (ICCA)",
    "location": "AIUB, Dhaka",
    "publisher": "ACM",
    "level": "A",
    "qIf": null,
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
    "impactBadge": "ACM A",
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
    "bibtex": "@inproceedings{anjum2026marinejf,\n  title={MarineJFormer: A Saliency-Aware Multi-Axis Vision Transformer for Underwater Marine Species Recognition},\n  author={Mst. Moushin Anjum and Obaidul Haque and Sheekar Banerjee and Mst. Fathama Akter Nesat and Ishtiak Al Mamoon},\n  booktitle={ACM International Conference on Computing Advancements (ICCA)},\n  year={2026},\n  organization={ACM}\n}",
    "apa": "Mst. Moushin Anjum, Obaidul Haque, Sheekar Banerjee, Mst. Fathama Akter Nesat, Ishtiak Al Mamoon (2026). MarineJFormer: A Saliency-Aware Multi-Axis Vision Transformer for Underwater Marine Species Recognition. ACM International Conference on Computing Advancements (ICCA).",
    "ieee": "Mst. Moushin Anjum, Obaidul Haque, Sheekar Banerjee, Mst. Fathama Akter Nesat, Ishtiak Al Mamoon, \"MarineJFormer: A Saliency-Aware Multi-Axis Vision Transformer for Underwater Marine Species Recognition,\" in ACM International Conference on Computing Advancements (ICCA), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "obais-mamba-kernel-invariant-anatomical-state-2026-31",
    "title": "OBAIS-Mamba: Kernel-Invariant Anatomical State Learning for Dose-Robust Low-Dose CT Reconstruction",
    "type": "Conference",
    "venue": "ACM International Conference on Computing Advancements (ICCA)",
    "location": "AIUB, Dhaka",
    "publisher": "ACM",
    "level": "A",
    "qIf": null,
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
    "impactBadge": "ACM A",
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
    "bibtex": "@inproceedings{haque2026obais-ma,\n  title={OBAIS-Mamba: Kernel-Invariant Anatomical State Learning for Dose-Robust Low-Dose CT Reconstruction},\n  author={Obaidul Haque and Abu Bakar Rakib and Ferdaus Anam Jibon and Tania Akter Setu and Afrin Jahan Chowdhury and Abrar Rakin},\n  booktitle={ACM International Conference on Computing Advancements (ICCA)},\n  year={2026},\n  organization={ACM}\n}",
    "apa": "Obaidul Haque, Abu Bakar Rakib, Ferdaus Anam Jibon, Tania Akter Setu, Afrin Jahan Chowdhury, Abrar Rakin (2026). OBAIS-Mamba: Kernel-Invariant Anatomical State Learning for Dose-Robust Low-Dose CT Reconstruction. ACM International Conference on Computing Advancements (ICCA).",
    "ieee": "Obaidul Haque, Abu Bakar Rakib, Ferdaus Anam Jibon, Tania Akter Setu, Afrin Jahan Chowdhury, Abrar Rakin, \"OBAIS-Mamba: Kernel-Invariant Anatomical State Learning for Dose-Robust Low-Dose CT Reconstruction,\" in ACM International Conference on Computing Advancements (ICCA), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "ag-t5-a-lightweight-memory-hub-transformer-fo-2026-32",
    "title": "AG-T5: A Lightweight Memory Hub Transformer for Efficient Abstractive Summarization",
    "type": "Conference",
    "venue": "IEEE Conference on Advances in Computing and Communications (COMPASS)",
    "location": "University of Dhaka",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
    "status": "presented",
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
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "635",
    "bibtex": "@inproceedings{haque2026ag-t5-a-,\n  title={AG-T5: A Lightweight Memory Hub Transformer for Efficient Abstractive Summarization},\n  author={Obaidul Haque and Abrar Rakin and Mariha Tabassum and Dr. Md. Abdul Awal},\n  booktitle={IEEE Conference on Advances in Computing and Communications (COMPASS)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Abrar Rakin, Mariha Tabassum, Dr. Md. Abdul Awal (2026). AG-T5: A Lightweight Memory Hub Transformer for Efficient Abstractive Summarization. IEEE Conference on Advances in Computing and Communications (COMPASS).",
    "ieee": "Obaidul Haque, Abrar Rakin, Mariha Tabassum, Dr. Md. Abdul Awal, \"AG-T5: A Lightweight Memory Hub Transformer for Efficient Abstractive Summarization,\" in IEEE Conference on Advances in Computing and Communications (COMPASS), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "explainable-multimodal-fusion-of-ecg-signals-2026-33",
    "title": "Explainable Multimodal Fusion of ECG Signals and Clinical Narratives for Automated Heart Disease Classification",
    "type": "Conference",
    "venue": "IEEE Conference on Advances in Computing and Communications (COMPASS)",
    "location": "University of Dhaka",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
    "status": "presented",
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
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "652",
    "bibtex": "@inproceedings{rakib2026explaina,\n  title={Explainable Multimodal Fusion of ECG Signals and Clinical Narratives for Automated Heart Disease Classification},\n  author={Abu Bakar Rakib and Ferdaus Anam Jibon and Obaidul Haque and Afsana Akter Lija and Dr. Md. Ashraful Islam},\n  booktitle={IEEE Conference on Advances in Computing and Communications (COMPASS)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Abu Bakar Rakib, Ferdaus Anam Jibon, Obaidul Haque, Afsana Akter Lija, Dr. Md. Ashraful Islam (2026). Explainable Multimodal Fusion of ECG Signals and Clinical Narratives for Automated Heart Disease Classification. IEEE Conference on Advances in Computing and Communications (COMPASS).",
    "ieee": "Abu Bakar Rakib, Ferdaus Anam Jibon, Obaidul Haque, Afsana Akter Lija, Dr. Md. Ashraful Islam, \"Explainable Multimodal Fusion of ECG Signals and Clinical Narratives for Automated Heart Disease Classification,\" in IEEE Conference on Advances in Computing and Communications (COMPASS), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "efficientmswin-a-yolo-guided-multi-scale-swin-2026-34",
    "title": "EfficientMSwin: A YOLO-Guided Multi-Scale Swin Transformer for Fine-Grained Malaria Cell Stage Classification",
    "type": "Conference",
    "venue": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
    "location": "Pabna, Bangladesh",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{haque2026efficien,\n  title={EfficientMSwin: A YOLO-Guided Multi-Scale Swin Transformer for Fine-Grained Malaria Cell Stage Classification},\n  author={Obaidul Haque and Mariha Tabassum and Ferdaus Anam Jibon and Tania Akter Setu and Shah Mostofa Tariquzzaman},\n  booktitle={IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Mariha Tabassum, Ferdaus Anam Jibon, Tania Akter Setu, Shah Mostofa Tariquzzaman (2026). EfficientMSwin: A YOLO-Guided Multi-Scale Swin Transformer for Fine-Grained Malaria Cell Stage Classification. IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT).",
    "ieee": "Obaidul Haque, Mariha Tabassum, Ferdaus Anam Jibon, Tania Akter Setu, Shah Mostofa Tariquzzaman, \"EfficientMSwin: A YOLO-Guided Multi-Scale Swin Transformer for Fine-Grained Malaria Cell Stage Classification,\" in IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "how-much-prosody-is-enough-compact-prosody-bo-2026-35",
    "title": "How Much Prosody Is Enough? Compact Prosody Bottlenecks for Lightweight Text-to-Speech",
    "type": "Conference",
    "venue": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
    "location": "Pabna, Bangladesh",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{haque2026how-much,\n  title={How Much Prosody Is Enough? Compact Prosody Bottlenecks for Lightweight Text-to-Speech},\n  author={Obaidul Haque and Abrar Rakin and Ferdaus Anam Jibon and Esrat Nourin and Mohshina Sultana},\n  booktitle={IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Abrar Rakin, Ferdaus Anam Jibon, Esrat Nourin, Mohshina Sultana (2026). How Much Prosody Is Enough? Compact Prosody Bottlenecks for Lightweight Text-to-Speech. IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT).",
    "ieee": "Obaidul Haque, Abrar Rakin, Ferdaus Anam Jibon, Esrat Nourin, Mohshina Sultana, \"How Much Prosody Is Enough? Compact Prosody Bottlenecks for Lightweight Text-to-Speech,\" in IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "vit-dominant-gated-efficient-hybrid-network-f-2026-36",
    "title": "ViT-Dominant Gated Efficient Hybrid Network for Jute Leaf Disease Classification",
    "type": "Conference",
    "venue": "IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)",
    "location": "Pabna, Bangladesh",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{rakib2026vit-domi,\n  title={ViT-Dominant Gated Efficient Hybrid Network for Jute Leaf Disease Classification},\n  author={Abu Bakar Rakib and Obaidul Haque and Ferdaus Anam Jibon and Dr. Md. Ashraful Islam and Md. Mahamudul Hasan Rahad},\n  booktitle={IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Abu Bakar Rakib, Obaidul Haque, Ferdaus Anam Jibon, Dr. Md. Ashraful Islam, Md. Mahamudul Hasan Rahad (2026). ViT-Dominant Gated Efficient Hybrid Network for Jute Leaf Disease Classification. IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT).",
    "ieee": "Abu Bakar Rakib, Obaidul Haque, Ferdaus Anam Jibon, Dr. Md. Ashraful Islam, Md. Mahamudul Hasan Rahad, \"ViT-Dominant Gated Efficient Hybrid Network for Jute Leaf Disease Classification,\" in IEEE International Conference on Electronics, Communications and Information Technology (ICONNECT), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "from-perception-to-reconstruction-type-aware-2026-37",
    "title": "From Perception to Reconstruction: Type-Aware Semantic Color Priors for Color Vision Deficiency",
    "type": "Conference",
    "venue": "IEEE RAAICON",
    "location": "JUST, Jessore",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{rakib2026from-per,\n  title={From Perception to Reconstruction: Type-Aware Semantic Color Priors for Color Vision Deficiency},\n  author={Abu Bakar Rakib and Obaidul Haque and Abrar Rakin and Ferdaus Anam Jibon and Rafat Ara and Esrat Nourin},\n  booktitle={IEEE RAAICON},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Abu Bakar Rakib, Obaidul Haque, Abrar Rakin, Ferdaus Anam Jibon, Rafat Ara, Esrat Nourin (2026). From Perception to Reconstruction: Type-Aware Semantic Color Priors for Color Vision Deficiency. IEEE RAAICON.",
    "ieee": "Abu Bakar Rakib, Obaidul Haque, Abrar Rakin, Ferdaus Anam Jibon, Rafat Ara, Esrat Nourin, \"From Perception to Reconstruction: Type-Aware Semantic Color Priors for Color Vision Deficiency,\" in IEEE RAAICON, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "gad-net-an-interpretable-deep-learning-framew-2026-38",
    "title": "GAD-Net: An Interpretable Deep Learning Framework for Automated Diabetic Retinopathy Screening in Smart Healthcare",
    "type": "Conference",
    "venue": "IEEE RAAICON",
    "location": "JUST, Jessore",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{rakin2026gad-net-,\n  title={GAD-Net: An Interpretable Deep Learning Framework for Automated Diabetic Retinopathy Screening in Smart Healthcare},\n  author={Abrar Rakin and Obaidul Haque and Md Istiak Ahamed and Dr. Md. Ashraful Islam and Ferdaus Anam Jibon and Abu Bakar Rakib},\n  booktitle={IEEE RAAICON},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Abrar Rakin, Obaidul Haque, Md Istiak Ahamed, Dr. Md. Ashraful Islam, Ferdaus Anam Jibon, Abu Bakar Rakib (2026). GAD-Net: An Interpretable Deep Learning Framework for Automated Diabetic Retinopathy Screening in Smart Healthcare. IEEE RAAICON.",
    "ieee": "Abrar Rakin, Obaidul Haque, Md Istiak Ahamed, Dr. Md. Ashraful Islam, Ferdaus Anam Jibon, Abu Bakar Rakib, \"GAD-Net: An Interpretable Deep Learning Framework for Automated Diabetic Retinopathy Screening in Smart Healthcare,\" in IEEE RAAICON, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "adaptive-multimodal-fusion-of-chest-x-ray-ima-2026-39",
    "title": "Adaptive Multimodal Fusion of Chest X-ray Images and Structured Radiology Reports for Pneumonia Classification",
    "type": "Conference",
    "venue": "IEEE BECITHCON",
    "location": "IUBAT, Dhaka",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{haque2026adaptive,\n  title={Adaptive Multimodal Fusion of Chest X-ray Images and Structured Radiology Reports for Pneumonia Classification},\n  author={Obaidul Haque and Ferdaus Anam Jibon and Mariha Tabassum and Esrat Nourin and Dr. Md. Ashraful Islam},\n  booktitle={IEEE BECITHCON},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Ferdaus Anam Jibon, Mariha Tabassum, Esrat Nourin, Dr. Md. Ashraful Islam (2026). Adaptive Multimodal Fusion of Chest X-ray Images and Structured Radiology Reports for Pneumonia Classification. IEEE BECITHCON.",
    "ieee": "Obaidul Haque, Ferdaus Anam Jibon, Mariha Tabassum, Esrat Nourin, Dr. Md. Ashraful Islam, \"Adaptive Multimodal Fusion of Chest X-ray Images and Structured Radiology Reports for Pneumonia Classification,\" in IEEE BECITHCON, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "a-morphology-aware-hybrid-framework-for-cervi-2026-40",
    "title": "A Morphology-Aware Hybrid Framework for Cervical Cell Classification",
    "type": "Conference",
    "venue": "IEEE BECITHCON",
    "location": "IUBAT, Dhaka",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{haque2026a-morpho,\n  title={A Morphology-Aware Hybrid Framework for Cervical Cell Classification},\n  author={Obaidul Haque and Kazi Lamia Sinja Sunjida and Ferdaus Anam Jibon and Sonia Afroz and Afsana Akter Lija},\n  booktitle={IEEE BECITHCON},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Kazi Lamia Sinja Sunjida, Ferdaus Anam Jibon, Sonia Afroz, Afsana Akter Lija (2026). A Morphology-Aware Hybrid Framework for Cervical Cell Classification. IEEE BECITHCON.",
    "ieee": "Obaidul Haque, Kazi Lamia Sinja Sunjida, Ferdaus Anam Jibon, Sonia Afroz, Afsana Akter Lija, \"A Morphology-Aware Hybrid Framework for Cervical Cell Classification,\" in IEEE BECITHCON, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "attention-enhanced-efficientnet-b3-for-automa-2026-41",
    "title": "Attention-Enhanced EfficientNet-B3 for Automated Tuberculosis Screening Using Chest Radiographs",
    "type": "Conference",
    "venue": "IEEE BECITHCON",
    "location": "IUBAT, Dhaka",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{haque2026attentio,\n  title={Attention-Enhanced EfficientNet-B3 for Automated Tuberculosis Screening Using Chest Radiographs},\n  author={Obaidul Haque and Abrar Rakin and Anay Kumer Ghosh and Abu Bakar Rakib and Snaholata Mondal},\n  booktitle={IEEE BECITHCON},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Abrar Rakin, Anay Kumer Ghosh, Abu Bakar Rakib, Snaholata Mondal (2026). Attention-Enhanced EfficientNet-B3 for Automated Tuberculosis Screening Using Chest Radiographs. IEEE BECITHCON.",
    "ieee": "Obaidul Haque, Abrar Rakin, Anay Kumer Ghosh, Abu Bakar Rakib, Snaholata Mondal, \"Attention-Enhanced EfficientNet-B3 for Automated Tuberculosis Screening Using Chest Radiographs,\" in IEEE BECITHCON, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "an-interpretable-dual-lead-cnn-transformer-hy-2026-42",
    "title": "An Interpretable Dual-Lead CNN-Transformer Hybrid Framework for ECG Arrhythmia Classification with Gradient-Based Explainability",
    "type": "Conference",
    "venue": "IEEE SPICSCON",
    "location": "BAUET, Natore",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{haque2026an-inter,\n  title={An Interpretable Dual-Lead CNN-Transformer Hybrid Framework for ECG Arrhythmia Classification with Gradient-Based Explainability},\n  author={Obaidul Haque and Ferdaus Anam Jibon and Abu Bakar Rakib and Md. Abdur Rahim and Rafat Ara and Mariha Tabassum},\n  booktitle={IEEE SPICSCON},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Ferdaus Anam Jibon, Abu Bakar Rakib, Md. Abdur Rahim, Rafat Ara, Mariha Tabassum (2026). An Interpretable Dual-Lead CNN-Transformer Hybrid Framework for ECG Arrhythmia Classification with Gradient-Based Explainability. IEEE SPICSCON.",
    "ieee": "Obaidul Haque, Ferdaus Anam Jibon, Abu Bakar Rakib, Md. Abdur Rahim, Rafat Ara, Mariha Tabassum, \"An Interpretable Dual-Lead CNN-Transformer Hybrid Framework for ECG Arrhythmia Classification with Gradient-Based Explainability,\" in IEEE SPICSCON, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "a-region-aware-adaptive-ecg-enhancement-frame-2026-43",
    "title": "A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction",
    "type": "Conference",
    "venue": "IEEE SPICSCON",
    "location": "BAUET, Natore",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{tabassum2026a-region,\n  title={A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction},\n  author={Mariha Tabassum and Obaidul Haque and Ferdaus Anam Jibon and Md. Abdur Rahim},\n  booktitle={IEEE SPICSCON},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Mariha Tabassum, Obaidul Haque, Ferdaus Anam Jibon, Md. Abdur Rahim (2026). A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction. IEEE SPICSCON.",
    "ieee": "Mariha Tabassum, Obaidul Haque, Ferdaus Anam Jibon, Md. Abdur Rahim, \"A Region-aware Adaptive ECG Enhancement Framework for Robust Morphology-preserving Signal Reconstruction,\" in IEEE SPICSCON, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "explainable-stacking-machine-learning-ensembl-2026-44",
    "title": "Explainable Stacking Machine Learning Ensemble Model for Liver Disease Prediction",
    "type": "Conference",
    "venue": "IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)",
    "location": "RUET, Rajshahi",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
    "status": "published",
    "year": 2026,
    "authorPosition": "1st Author",
    "authors": "Obaidul Haque, Md. Samiul Alom, Ferdaus Anam Jibon, Saikat Kumar Gain, Md. Mahbub Alam, Md Abdul Ahad Linkon",
    "authorList": [
      "Obaidul Haque",
      "Md. Samiul Alom",
      "Ferdaus Anam Jibon",
      "Saikat Kumar Gain",
      "Md. Mahbub Alam",
      "Md Abdul Ahad Linkon"
    ],
    "category": "Clinical AI & Healthcare",
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "344",
    "bibtex": "@inproceedings{haque2026explaina,\n  title={Explainable Stacking Machine Learning Ensemble Model for Liver Disease Prediction},\n  author={Obaidul Haque and Md. Samiul Alom and Ferdaus Anam Jibon and Saikat Kumar Gain and Md. Mahbub Alam and Md Abdul Ahad Linkon},\n  booktitle={IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Obaidul Haque, Md. Samiul Alom, Ferdaus Anam Jibon, Saikat Kumar Gain, Md. Mahbub Alam, Md Abdul Ahad Linkon (2026). Explainable Stacking Machine Learning Ensemble Model for Liver Disease Prediction. IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE).",
    "ieee": "Obaidul Haque, Md. Samiul Alom, Ferdaus Anam Jibon, Saikat Kumar Gain, Md. Mahbub Alam, Md Abdul Ahad Linkon, \"Explainable Stacking Machine Learning Ensemble Model for Liver Disease Prediction,\" in IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "sentiment-analysis-of-youtube-comments-on-the-2026-45",
    "title": "Sentiment Analysis of YouTube Comments on the Russia–Ukraine Conflict: A Comparative Study of Machine Learning and Transformer-Based Approaches",
    "type": "Conference",
    "venue": "IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)",
    "location": "RUET, Rajshahi",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "939",
    "bibtex": "@inproceedings{rakib2026sentimen,\n  title={Sentiment Analysis of YouTube Comments on the Russia–Ukraine Conflict: A Comparative Study of Machine Learning and Transformer-Based Approaches},\n  author={Abu Bakar Rakib and Md. Mahbub Alam and Obaidul Haque and Snaholata Mondal},\n  booktitle={IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Abu Bakar Rakib, Md. Mahbub Alam, Obaidul Haque, Snaholata Mondal (2026). Sentiment Analysis of YouTube Comments on the Russia–Ukraine Conflict: A Comparative Study of Machine Learning and Transformer-Based Approaches. IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE).",
    "ieee": "Abu Bakar Rakib, Md. Mahbub Alam, Obaidul Haque, Snaholata Mondal, \"Sentiment Analysis of YouTube Comments on the Russia–Ukraine Conflict: A Comparative Study of Machine Learning and Transformer-Based Approaches,\" in IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "bangla-semantic-analysis-using-transformer-ba-2026-46",
    "title": "Bangla Semantic analysis using Transformer-Based BanglaBERT model",
    "type": "Conference",
    "venue": "IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)",
    "location": "RUET, Rajshahi",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "996",
    "bibtex": "@inproceedings{gain2026bangla-s,\n  title={Bangla Semantic analysis using Transformer-Based BanglaBERT model},\n  author={Saikat Kumar Gain and Obaidul Haque and Rifat Hossain and A.S.M. Shakil Ahamed},\n  booktitle={IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Saikat Kumar Gain, Obaidul Haque, Rifat Hossain, A.S.M. Shakil Ahamed (2026). Bangla Semantic analysis using Transformer-Based BanglaBERT model. IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE).",
    "ieee": "Saikat Kumar Gain, Obaidul Haque, Rifat Hossain, A.S.M. Shakil Ahamed, \"Bangla Semantic analysis using Transformer-Based BanglaBERT model,\" in IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ICECTE), 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "a-hybrid-stacking-based-framework-for-multicl-2026-47",
    "title": "A Hybrid Stacking-Based Framework for Multiclass Road Accident Severity Prediction with Interpretable SHAP Analysis",
    "type": "Conference",
    "venue": "IEEE QPAIN",
    "location": "CUET, Chittagong",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "4648",
    "bibtex": "@inproceedings{akter2026a-hybrid,\n  title={A Hybrid Stacking-Based Framework for Multiclass Road Accident Severity Prediction with Interpretable SHAP Analysis},\n  author={Maksuda Akter and Obaidul Haque and Mariha Tabassum and Rajib Khan},\n  booktitle={IEEE QPAIN},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Maksuda Akter, Obaidul Haque, Mariha Tabassum, Rajib Khan (2026). A Hybrid Stacking-Based Framework for Multiclass Road Accident Severity Prediction with Interpretable SHAP Analysis. IEEE QPAIN.",
    "ieee": "Maksuda Akter, Obaidul Haque, Mariha Tabassum, Rajib Khan, \"A Hybrid Stacking-Based Framework for Multiclass Road Accident Severity Prediction with Interpretable SHAP Analysis,\" in IEEE QPAIN, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "aspect-based-sentiment-analysis-of-bangladesh-2026-48",
    "title": "Aspect-Based Sentiment Analysis of Bangladeshi IT Service Reviews Using Transformer Architectures and Post-Hoc interpretability",
    "type": "Conference",
    "venue": "IEEE QPAIN",
    "location": "CUET, Chittagong",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "4696",
    "bibtex": "@inproceedings{khan2026aspect-b,\n  title={Aspect-Based Sentiment Analysis of Bangladeshi IT Service Reviews Using Transformer Architectures and Post-Hoc interpretability},\n  author={Rajib Khan and Abu Bakar Rakib and Obaidul Haque and Mariha Tabassum and Md Saidur Rahman and Maksuda Akter},\n  booktitle={IEEE QPAIN},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Rajib Khan, Abu Bakar Rakib, Obaidul Haque, Mariha Tabassum, Md Saidur Rahman, Maksuda Akter (2026). Aspect-Based Sentiment Analysis of Bangladeshi IT Service Reviews Using Transformer Architectures and Post-Hoc interpretability. IEEE QPAIN.",
    "ieee": "Rajib Khan, Abu Bakar Rakib, Obaidul Haque, Mariha Tabassum, Md Saidur Rahman, Maksuda Akter, \"Aspect-Based Sentiment Analysis of Bangladeshi IT Service Reviews Using Transformer Architectures and Post-Hoc interpretability,\" in IEEE QPAIN, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "emotion-aware-token-reweighting-for-aspect-ba-2026-49",
    "title": "Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text",
    "type": "Conference",
    "venue": "IEEE QPAIN",
    "location": "CUET, Chittagong",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "4671",
    "bibtex": "@inproceedings{tabassum2026emotion-,\n  title={Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text},\n  author={Mariha Tabassum and Obaidul Haque and Rajib Khan and Md Saidur Rahman and Maksuda Akter},\n  booktitle={IEEE QPAIN},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Mariha Tabassum, Obaidul Haque, Rajib Khan, Md Saidur Rahman, Maksuda Akter (2026). Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text. IEEE QPAIN.",
    "ieee": "Mariha Tabassum, Obaidul Haque, Rajib Khan, Md Saidur Rahman, Maksuda Akter, \"Emotion-Aware Token Reweighting for Aspect-Based Emotion Detection in Bangla Text,\" in IEEE QPAIN, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "transformer-based-sentence-reconstruction-fro-2026-50",
    "title": "Transformer-Based Sentence Reconstruction from Jumbled Words: A Comparative Evaluation Against Sequence Models",
    "type": "Conference",
    "venue": "IEEE QPAIN",
    "location": "CUET, Chittagong",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "url": null,
    "doi": null,
    "pid": "1220",
    "bibtex": "@inproceedings{rakib2026transfor,\n  title={Transformer-Based Sentence Reconstruction from Jumbled Words: A Comparative Evaluation Against Sequence Models},\n  author={Abu Bakar Rakib and Obaidul Haque and Md. Samiul Alom and Md Nazir Ahmed},\n  booktitle={IEEE QPAIN},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Abu Bakar Rakib, Obaidul Haque, Md. Samiul Alom, Md Nazir Ahmed (2026). Transformer-Based Sentence Reconstruction from Jumbled Words: A Comparative Evaluation Against Sequence Models. IEEE QPAIN.",
    "ieee": "Abu Bakar Rakib, Obaidul Haque, Md. Samiul Alom, Md Nazir Ahmed, \"Transformer-Based Sentence Reconstruction from Jumbled Words: A Comparative Evaluation Against Sequence Models,\" in IEEE QPAIN, 2026.",
    "contributionShare": "60%+"
  },
  {
    "id": "an-explainable-two-stage-deep-learning-fram-2026-51",
    "title": "An Explainable Two-Stage Deep Learning Framework for Bone Region Classification and Fracture Detection with Localization on the FracAtlas Dataset",
    "type": "Conference",
    "venue": "IEEE International Conference on Sustainable Technologies for Industry 5.0 (STI)",
    "location": "Green University, Dhaka",
    "publisher": "IEEE",
    "level": "C",
    "qIf": null,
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
    "impactBadge": "IEEE C",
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
    "bibtex": "@inproceedings{rakib2026fracatla,\n  title={An Explainable Two-Stage Deep Learning Framework for Bone Region Classification and Fracture Detection with Localization on the FracAtlas Dataset},\n  author={Abu Bakar Rakib and Obaidul Haque and Md Istiak Ahamed and Dr. Md. Ashraful Islam and Abrar Rakin and Esrat Nourin and Ferdaus Anam Jibon},\n  booktitle={IEEE International Conference on Sustainable Technologies for Industry 5.0 (STI)},\n  year={2026},\n  organization={IEEE}\n}",
    "apa": "Abu Bakar Rakib, Obaidul Haque, Md Istiak Ahamed, Dr. Md. Ashraful Islam, Abrar Rakin, Esrat Nourin, Ferdaus Anam Jibon (2026). An Explainable Two-Stage Deep Learning Framework for Bone Region Classification and Fracture Detection with Localization on the FracAtlas Dataset. IEEE International Conference on Sustainable Technologies for Industry 5.0 (STI).",
    "ieee": "Abu Bakar Rakib, Obaidul Haque, Md Istiak Ahamed, Dr. Md. Ashraful Islam, Abrar Rakin, Esrat Nourin, Ferdaus Anam Jibon, \"An Explainable Two-Stage Deep Learning Framework for Bone Region Classification and Fracture Detection with Localization on the FracAtlas Dataset,\" in IEEE International Conference on Sustainable Technologies for Industry 5.0 (STI), 2026.",
    "contributionShare": "60%+"
  }
];

export const highlightedPapers: ResearchPublication[] = researchPublications;

export const publicationOverviewStats = {
  totalPapers: '27',
  firstAuthorCount: '11',
  primaryContributorCount: '25',
  publishedCount: '11',
  presentedCount: '15',
  underReviewCount: '1',
  venues: 'ACM, IEEE, Springer Nature',
};
