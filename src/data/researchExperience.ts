import type { SignalKind } from '@/components/experience/SignalTrace';
import { researchPublications } from './research';

export interface ResearchTopic {
  label: string;
  /** Set only when the paper is on the Research page. The topic then opens it. */
  paperId?: string;
}

export interface TopicGroup {
  label: string;
  /** The moving drawing beside the topics: a signal, or medical scans. */
  drawing?: SignalKind | 'scan';
  topics: ResearchTopic[];
}

export interface ResearchCollaboration {
  id: string;
  name: string;
  /** Only filled in where it is known. */
  position?: string;
  /** How we work together, when it is more than writing papers. */
  relation?: string;
  /** "October 2025 – Present", a single month, or "Present" when the start is not known. */
  period: string;
  /** Shown under a single date. */
  periodNote?: string;
  field: string;
  overview: string;
  /** The name as it is written on the papers. Without it, no papers are out yet. */
  author?: string;
  /** The subject most of the work is about, shown first and larger. */
  mainFocus?: { label: string; text: string; groups: TopicGroup[] };
  topicGroups: TopicGroup[];
  /** Shows words of two languages joined by meaning, in place of topics. */
  showsLanguage?: boolean;
}

export const researchCollaborations: ResearchCollaboration[] = [
  {
    id: 'ferdaus-anam-jibon',
    name: 'Ferdaus Anam Jibon',
    position: 'Associate Professor, IUBAT',
    relation: 'I work under him as a researcher.',
    period: 'May 2026 – Present',
    field: 'Biomedical engineering',
    overview: 'Most of our work is on signals from the body. We also work on medical images and a few other topics.',
    author: 'Ferdaus Anam Jibon',
    mainFocus: {
      label: 'Biomedical signal processing',
      text: 'Reading brain, sleep, heart and voice signals with deep learning, mainly to detect and understand epileptic seizures.',
      groups: [
        {
          label: 'Brain signals (EEG) and epilepsy',
          drawing: 'eeg',
          topics: [
            { label: 'Seizure detection', paperId: 'a-dynamic-hyperedge-evolution-and-interaction-2026-52' },
            { label: 'Seizure classification', paperId: 'a-morphology-driven-dynamic-graph-attention-2026-53' },
            { label: 'Seizure detection from the alpha band' },
            { label: 'Seizure stages over time' },
            { label: 'Comparing EEG frequency bands' },
            { label: 'Seizure severity mapping' },
            { label: 'Types of seizure in newborns' },
          ],
        },
        {
          label: 'Heart signals (ECG)',
          drawing: 'ecg',
          topics: [
            { label: 'Arrhythmia classification', paperId: 'an-interpretable-dual-lead-cnn-transformer-hy-2026-42' },
            { label: 'Signal enhancement', paperId: 'a-region-aware-adaptive-ecg-enhancement-frame-2026-43' },
            { label: 'Heart disease from ECG and clinical notes', paperId: 'explainable-multimodal-fusion-of-ecg-signals-2026-33' },
          ],
        },
        {
          label: 'Sleep signals',
          drawing: 'sleep',
          topics: [{ label: 'Sleep stages from EEG, EOG and EMG' }, { label: 'Sleep apnea across sleep stages' }],
        },
        {
          label: 'Voice signals',
          drawing: 'voice',
          topics: [{ label: 'Voice disorder classification' }, { label: 'Parkinson’s severity from voice' }],
        },
      ],
    },
    topicGroups: [
      {
        label: 'Medical imaging',
        drawing: 'scan',
        topics: [
          { label: 'Alzheimer’s stages from brain MRI', paperId: 'automated-classification-of-alzheimers-diseas-2026-2' },
          { label: 'Low-dose CT reconstruction', paperId: 'obais-mamba-kernel-invariant-anatomical-state-2026-31' },
          { label: 'Pneumonia from chest X-rays', paperId: 'adaptive-multimodal-fusion-of-chest-x-ray-ima-2026-39' },
          { label: 'Bone fracture detection', paperId: 'an-explainable-two-stage-deep-learning-fram-2026-51' },
          { label: 'Diabetic retinopathy screening', paperId: 'gad-net-an-interpretable-deep-learning-framew-2026-38' },
          { label: 'Malaria cell stages', paperId: 'efficientmswin-a-yolo-guided-multi-scale-swin-2026-34' },
          { label: 'Cervical cell classification', paperId: 'a-morphology-aware-hybrid-framework-for-cervi-2026-40' },
          { label: 'Colour vision deficiency', paperId: 'from-perception-to-reconstruction-type-aware-2026-37' },
        ],
      },
      {
        label: 'Other topics',
        topics: [
          { label: 'Liver disease prediction', paperId: 'explainable-stacking-machine-learning-ensembl-2026-44' },
          { label: 'Jute leaf disease classification', paperId: 'vit-dominant-gated-efficient-hybrid-network-f-2026-36' },
          { label: 'Lightweight text-to-speech', paperId: 'how-much-prosody-is-enough-compact-prosody-bo-2026-35' },
        ],
      },
    ],
  },
  {
    id: 'ishtiak-al-mamoon',
    name: 'Dr. Ishtiak Al Mamoon',
    period: 'October 2025 – Present',
    field: 'Computer vision and machine learning',
    overview: 'I have contributed to many of his projects, from building datasets to training image models.',
    author: 'Ishtiak Al Mamoon',
    topicGroups: [
      {
        label: 'Topics',
        topics: [
          { label: 'Coin dataset' },
          { label: 'Medical datasets' },
          { label: 'Thyroid nodules in ultrasound' },
          { label: 'Agriculture' },
          { label: 'Underwater marine species recognition', paperId: 'marinejformer-a-saliency-aware-multi-axis-vis-2026-30' },
        ],
      },
    ],
  },
  {
    id: 'md-abdul-awal',
    name: 'Dr. Md. Abdul Awal',
    period: 'October 2025 – Present',
    field: 'Computer vision and machine learning',
    overview: 'The same kind of work as with Dr. Mamoon, plus lightweight models for text.',
    author: 'Dr. Md. Abdul Awal',
    topicGroups: [
      {
        label: 'Topics',
        topics: [
          { label: 'Medical datasets' },
          { label: 'Agriculture' },
          { label: 'Tea leaf disease recognition' },
          { label: 'Lightweight text summarization', paperId: 'ag-t5-a-lightweight-memory-hub-transformer-fo-2026-32' },
        ],
      },
    ],
  },
  {
    id: 'md-alamin-talukder',
    name: 'Md. Alamin Talukder',
    period: 'October 2025',
    periodNote: 'Started working together',
    field: 'Machine learning',
    overview: 'One of the first people I did research with. It was unfortunate that I wasn’t able to work more with him.',
    author: 'Md. Alamin Talukder',
    topicGroups: [
      {
        label: 'Topics',
        topics: [{ label: 'Stroke prediction', paperId: 'stroke-prediction-using-ensemble-machine-and-2025-1' }],
      },
    ],
  },
  {
    id: 'tanjin-taharat-arupa',
    name: 'Tanjin Taharat Arupa',
    period: 'Present',
    periodNote: 'Working together now',
    field: 'Natural language processing (NLP)',
    overview: 'We are currently working together on NLP topics.',
    showsLanguage: true,
    topicGroups: [],
  },
];

export const countPapersWith = (author: string) =>
  researchPublications.filter((paper) => paper.authorList.includes(author)).length;

// A topic with a paper must open one that was really written with that person.
researchCollaborations.forEach(({ author, mainFocus, topicGroups }) =>
  [...(mainFocus?.groups ?? []), ...topicGroups].forEach(({ topics }) =>
    topics.forEach(({ paperId }) => {
      if (!paperId) return;
      const paper = researchPublications.find((p) => p.id === paperId);
      if (!paper || !author || !paper.authorList.includes(author)) throw new Error(`Topic does not match a paper: ${paperId}`);
    })
  )
);
