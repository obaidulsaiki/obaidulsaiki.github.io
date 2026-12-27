export interface SystemNode {
  id: string;
  label: string;
  note: string;
  /** Place on a grid of three columns and three rows. */
  column: 0 | 1 | 2;
  row: 0 | 1 | 2;
}

export interface SystemFlow {
  label: string;
  steps: { at: string; text: string }[];
}

export interface SystemMapData {
  nodes: SystemNode[];
  links: [from: string, to: string][];
  flows: SystemFlow[];
}

/** How each open-source project works, by project id, and the idea of the thesis. Keep the projects in step with their repositories. */
export const systemMaps: Record<string, SystemMapData> = {
  thesis: {
    nodes: [
      { id: 'comment', label: 'Comment', note: 'Bangla text', column: 0, row: 0 },
      { id: 'aspect', label: 'Aspect', note: 'What it is about', column: 0, row: 2 },
      { id: 'layers', label: 'BERT layers', note: 'Read together', column: 1, row: 1 },
      { id: 'answer', label: 'Decision', note: 'For that aspect', column: 2, row: 1 },
    ],
    links: [
      ['comment', 'layers'],
      ['aspect', 'layers'],
      ['layers', 'answer'],
    ],
    flows: [
      {
        label: 'How it works',
        steps: [
          { at: 'comment', text: 'A comment from the EmoNoBa dataset goes in.' },
          { at: 'aspect', text: 'The aspect it talks about gets its own embedding.' },
          { at: 'layers', text: 'That embedding stays with the text inside the transformer layers.' },
          { at: 'answer', text: 'The model decides if there is hate speech about that aspect.' },
        ],
      },
    ],
  },
  edumaster: {
    nodes: [
      { id: 'react', label: 'React', note: 'Web app', column: 0, row: 1 },
      { id: 'socket', label: 'WebSocket', note: 'Live updates', column: 0, row: 2 },
      { id: 'langchain', label: 'LangChain4j', note: 'AI context', column: 1, row: 0 },
      { id: 'spring', label: 'Spring Boot', note: 'API', column: 1, row: 1 },
      { id: 'pdf', label: 'OpenPDF', note: 'Documents', column: 1, row: 2 },
      { id: 'ollama', label: 'Ollama', note: 'Local model', column: 2, row: 0 },
      { id: 'postgres', label: 'PostgreSQL', note: 'Database', column: 2, row: 1 },
      { id: 'mail', label: 'Email', note: 'Delivery', column: 2, row: 2 },
    ],
    links: [
      ['react', 'spring'],
      ['spring', 'langchain'],
      ['langchain', 'ollama'],
      ['spring', 'postgres'],
      ['spring', 'pdf'],
      ['pdf', 'mail'],
      ['spring', 'socket'],
      ['socket', 'react'],
    ],
    flows: [
      {
        label: 'Ask the AI tutor',
        steps: [
          { at: 'react', text: 'A student asks a question about the course.' },
          { at: 'spring', text: 'The API checks who is asking, using a signed token.' },
          { at: 'langchain', text: 'Course context and earlier messages are added.' },
          { at: 'ollama', text: 'A language model on the same machine writes the answer.' },
          { at: 'langchain', text: 'The answer is kept in memory for the next question.' },
          { at: 'spring', text: 'The API sends the answer back.' },
          { at: 'react', text: 'The student reads it and can ask more.' },
        ],
      },
      {
        label: 'Finish a course',
        steps: [
          { at: 'react', text: 'A student completes the last lesson.' },
          { at: 'spring', text: 'The API checks that everything is done.' },
          { at: 'postgres', text: 'The completed course is saved.' },
          { at: 'spring', text: 'A certificate is requested.' },
          { at: 'pdf', text: 'The certificate is made as a PDF.' },
          { at: 'mail', text: 'It arrives by email.' },
        ],
      },
      {
        label: 'Get a live update',
        steps: [
          { at: 'spring', text: 'Something new happens on the platform.' },
          { at: 'socket', text: 'The server pushes it out over an open connection.' },
          { at: 'react', text: 'It appears at once, with no refresh.' },
        ],
      },
    ],
  },
  'research-tracker': {
    nodes: [
      { id: 'angular', label: 'Angular', note: 'In Electron', column: 0, row: 1 },
      { id: 'openalex', label: 'OpenAlex', note: 'And DOI lookup', column: 1, row: 0 },
      { id: 'spring', label: 'Spring Boot', note: 'API', column: 1, row: 1 },
      { id: 'files', label: 'Exports', note: 'CSV, Excel, PDF', column: 1, row: 2 },
      { id: 'postgres', label: 'PostgreSQL', note: 'Database', column: 2, row: 1 },
    ],
    links: [
      ['angular', 'spring'],
      ['spring', 'openalex'],
      ['spring', 'postgres'],
      ['spring', 'files'],
    ],
    flows: [
      {
        label: 'Add a paper by DOI',
        steps: [
          { at: 'angular', text: 'You paste the DOI of a paper.' },
          { at: 'spring', text: 'The API takes the request.' },
          { at: 'openalex', text: 'The details of the paper are looked up.' },
          { at: 'spring', text: 'It checks that the paper is not a duplicate.' },
          { at: 'postgres', text: 'The paper is saved.' },
          { at: 'spring', text: 'The API confirms it.' },
          { at: 'angular', text: 'The paper appears in your list.' },
        ],
      },
      {
        label: 'Edit a paper',
        steps: [
          { at: 'angular', text: 'You change a detail.' },
          { at: 'spring', text: 'The API works out exactly what changed.' },
          { at: 'postgres', text: 'The change goes into the version history and audit log.' },
          { at: 'spring', text: 'The API confirms it.' },
          { at: 'angular', text: 'You can look back at every version.' },
        ],
      },
      {
        label: 'Export the list',
        steps: [
          { at: 'angular', text: 'You ask for an export.' },
          { at: 'spring', text: 'The API collects the papers.' },
          { at: 'postgres', text: 'The records are read.' },
          { at: 'spring', text: 'They are arranged for the file.' },
          { at: 'files', text: 'You get CSV, Excel or PDF.' },
        ],
      },
    ],
  },
};
