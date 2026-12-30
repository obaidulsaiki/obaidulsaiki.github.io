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

/** The five papers highlighted on the CV. */
export const selectedPapers = [
  'obais-mamba-kernel-invariant-anatomical-state-2026-31',
  'automated-classification-of-alzheimers-diseas-2026-2',
  'an-interpretable-dual-lead-cnn-transformer-hy-2026-42',
  'stroke-prediction-using-ensemble-machine-and-2025-1',
  'efficientmswin-a-yolo-guided-multi-scale-swin-2026-34',
].map((id) => {
  const paper = researchPublications.find((p) => p.id === id);
  if (!paper) throw new Error(`Selected paper not found: ${id}`);
  return paper;
});
