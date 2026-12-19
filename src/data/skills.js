/**
 * level: 'used' (used in project work) | 'developing' (actively building depth) | 'learning'
 * Keep these labels honest and aligned with the résumé and LinkedIn.
 */
export const skillGroups = [
  {
    title: 'Backend & software',
    items: [
      { name: 'Python', level: 'used' },
      { name: 'FastAPI', level: 'developing' },
      { name: 'Flask', level: 'developing' },
      { name: 'REST APIs', level: 'developing' },
      { name: 'PostgreSQL', level: 'developing' },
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
      { name: 'scikit-learn', level: 'used' },
      { name: 'MONAI', level: 'developing' },
      { name: 'Model evaluation', level: 'learning' },
    ],
  },
  {
    title: 'Learning',
    items: [
      { name: 'SQL', level: 'learning' },
      { name: 'Java', level: 'learning' },
      { name: 'RAG', level: 'learning' },
      { name: 'LLMs', level: 'learning' },
      { name: 'OpenCV', level: 'learning' },
      { name: 'DICOM', level: 'learning' },
      { name: 'YOLO', level: 'learning' },
      { name: 'AWS cloud fundamentals', level: 'learning' },
    ],
  },
]

export const levelLabel = {
  used: 'Used in projects',
  developing: 'Developing now',
  learning: 'Learning',
}

export const marqueeItems = [
  'Python', 'FastAPI', 'PostgreSQL', 'Machine learning', 'PyTorch', 'Flask', 'Git', 'REST APIs',
]
