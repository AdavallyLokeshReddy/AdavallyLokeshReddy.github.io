/**
 * level: 'used' (used in project work) | 'developing' (actively building depth) | 'learning'
 * Keep these labels honest and aligned with the résumé and LinkedIn.
 * Career order: Python/backend/software primary; data analyst secondary (no claims yet);
 * AI/ML + GenAI specialization strengthens from Feb 2027.
 */
export const skillGroups = [
  {
    title: 'Backend & software',
    items: [
      { name: 'Python', level: 'used' },
      { name: 'FastAPI', level: 'used' },
      { name: 'PostgreSQL', level: 'used' },
      { name: 'SQLAlchemy', level: 'developing' },
      { name: 'REST APIs', level: 'developing' },
      { name: 'pytest', level: 'developing' },
      { name: 'Docker', level: 'developing' },
      { name: 'GitHub Actions CI', level: 'developing' },
      { name: 'Git', level: 'used' },
      { name: 'GitHub', level: 'used' },
    ],
  },
  {
    title: 'CS fundamentals',
    items: [
      { name: 'Data structures & algorithms', level: 'learning' },
      { name: 'Object-oriented programming', level: 'developing' },
      { name: 'DBMS', level: 'learning' },
      { name: 'Operating systems', level: 'learning' },
      { name: 'Computer networks', level: 'learning' },
    ],
  },
  {
    title: 'AI/ML',
    items: [
      { name: 'Machine learning', level: 'used' },
      { name: 'PyTorch', level: 'developing' },
      { name: 'MONAI', level: 'developing' },
      { name: 'Model evaluation', level: 'learning' },
    ],
  },
  {
    title: 'Learning',
    items: [
      { name: 'SQL', level: 'learning' },
      { name: 'Pandas', level: 'learning' },
      { name: 'scikit-learn', level: 'learning' },
      { name: 'RAG', level: 'learning' },
      { name: 'LLMs', level: 'learning' },
      { name: 'OpenCV', level: 'learning' },
      { name: 'DICOM', level: 'learning' },
    ],
  },
]

export const levelLabel = {
  used: 'Used in projects',
  developing: 'Developing now',
  learning: 'Learning',
}

export const marqueeItems = [
  'Python', 'FastAPI', 'PostgreSQL', 'pytest', 'Docker', 'GitHub Actions', 'Machine learning', 'PyTorch', 'Git', 'REST APIs',
]
