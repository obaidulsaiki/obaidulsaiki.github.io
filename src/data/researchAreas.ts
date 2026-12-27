import { researchPublications, type ResearchPublication } from './research';

type Category = ResearchPublication['category'];

export interface ResearchArea {
  id: string;
  label: string;
  category: Category;
}

/** Short ids are used in links such as /research/?area=vision */
export const researchAreas: ResearchArea[] = [
  { id: 'vision', label: 'Computer vision and medical imaging', category: 'Computer Vision & Medical Imaging' },
  { id: 'nlp', label: 'NLP and speech', category: 'NLP & Speech Processing' },
  { id: 'signals', label: 'Biomedical signals', category: 'Biomedical Signal Processing' },
  { id: 'clinical', label: 'Clinical AI', category: 'Clinical AI & Healthcare' },
  { id: 'environment', label: 'Agriculture and environment', category: 'Agriculture & Environmental AI' },
  { id: 'applied', label: 'Applied machine learning', category: 'Applied Machine Learning & Analytics' },
];

export const countPapers = (category: Category) =>
  researchPublications.filter((paper) => paper.category === category).length;

/** The five papers highlighted on the CV, each with a one-line plain summary. */
export const selectedPapers = [
  {
    id: 'obais-mamba-kernel-invariant-anatomical-state-2026-31',
    summary: 'A state-space (Mamba) model that reconstructs low-dose CT scans across dose levels and scanner kernels.',
  },
  {
    id: 'automated-classification-of-alzheimers-diseas-2026-2',
    summary: 'Deep learning that grades the stage of Alzheimer’s disease from brain scans.',
  },
  {
    id: 'an-interpretable-dual-lead-cnn-transformer-hy-2026-42',
    summary: 'A CNN and a Transformer read two ECG leads together, and gradients show which beats drove the decision.',
  },
  {
    id: 'stroke-prediction-using-ensemble-machine-and-2025-1',
    summary: 'A comparison of ensemble machine learning and deep learning for early stroke screening.',
  },
  {
    id: 'efficientmswin-a-yolo-guided-multi-scale-swin-2026-34',
    summary: 'YOLO guides a multi-scale Swin Transformer that tells malaria cell stages apart.',
  },
].map(({ id, summary }) => {
  const paper = researchPublications.find((p) => p.id === id);
  if (!paper) throw new Error(`Selected paper not found: ${id}`);
  return { paper, summary };
});
