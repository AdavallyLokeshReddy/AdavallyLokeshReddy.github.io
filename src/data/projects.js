/**
 * Featured project content. Statuses are deliberately conservative:
 * CT is the current model scope; MRI and X-ray are future expansion.
 * Stage status values: 'implemented' | 'in-progress' | 'planned'
 */

export const flagship = {
  id: 'medical',
  title: 'Agentic Medical Image Analysis & Clinical Workflow Automation',
  shortTitle: 'Agentic Medical Image Analysis',
  category: 'Python backend · Medical imaging',
  brief:
    'A Python/FastAPI backend and governed workflow architecture for medical-image analysis. Current model scope: CT. MRI and X-ray are future expansion.',
  tags: ['Python', 'FastAPI', 'PostgreSQL', 'PyTorch'],
  status: 'Active development',
  scope:
    'A research prototype that connects CT model tools to case management, evidence verification, human review, structured reporting, persistence, and audit structures. It is the working prototype behind a paper accepted at IEEE ICCSAI 2026.',
  disclaimer:
    'This is a research and engineering project in active development. It is not a clinically validated medical device, is not intended to diagnose patients or replace clinicians, and makes no claims about clinical accuracy, safety or regulatory compliance.',
  repo: 'https://github.com/AdavallyLokeshReddy/agentic-medical-image-analysis',
  demo: null,
  docs: null,
  overview:
    'I am building the engineering around medical-imaging models, not presenting a standalone classifier as a finished product. The current registered model scope is CT, with tools for intracranial haemorrhage detection, lung-nodule detection, multi-organ segmentation, pancreas/tumour segmentation, and whole-body CT segmentation. MRI and X-ray will be added later as separate modality-specific pipelines.',
  problem:
    'Medical-imaging workflows involve repetitive, time-sensitive steps: preparing studies, running analysis, checking outputs, recording evidence, and routing cases for review. I am exploring how much of that workflow can be structured in software while keeping a person in control of every decision.',
  why: 'A model output is only useful if it is verifiable, traceable and fits an existing workflow. That makes the backend engineering around the model—verification, uncertainty handling, human review, persistence, and auditability—as important as the model itself.',
  users: [
    'Intended reader: a clinician or radiology team member reviewing results. This is an assumption, not a validated user study.',
    'Intended workflow: a CT study comes in, is preprocessed and analysed by registered tools, is verified, and produces a structured report that a human reviews.',
  ],
  approach:
    'A Python backend with FastAPI routes, an orchestrator, case state, task graph, tool registry, and safety contract. The repository includes CT preprocessing, PyTorch/MONAI model-workflow integration, evidence verification, human-review lifecycle, structured reporting, PostgreSQL persistence, audit structures, and automated regression/integration tests. Model weights, datasets, case files, and some external model code are kept outside the public repository, so a fresh clone cannot run every model-backed pathway end to end.',
  decisions: [
    {
      t: 'CT first, other modalities later',
      d: 'CT is the current scope. MRI and X-ray need separate preprocessing, models, verification, and evaluation, so they are future pipelines rather than claimed features.',
    },
    {
      t: 'Orchestration around models, not one big model',
      d: 'Each tool has a clear contract, so stages can be tested, swapped and audited independently.',
    },
    {
      t: 'Verification and a safety contract before reporting',
      d: 'Tool outputs become evidence objects that are checked before anything reaches a report.',
    },
    {
      t: 'Human review and audit trail as first-class features',
      d: 'Outputs are decision support for a reviewer, never autonomous diagnosis, and workflow steps are recorded.',
    },
  ],
  challenges: [
    'No end-to-end clinical evaluation or validation yet. Reliability of the full workflow is still being evaluated.',
    'Model-runtime integration and uncertainty handling are still being improved.',
    'Weights, datasets, case files, and some external model code are not published, so a public demo is not possible without proper authorisation and safeguards.',
    'MRI and X-ray cannot reuse the CT pipeline directly; each needs its own data handling, models, verification, and evaluation.',
  ],
  milestones: [
    'Strengthen the CT workflow and API/test coverage',
    'Improve model-runtime integration, evidence verification and uncertainty handling',
    'Evaluate CT workflow reliability end to end',
    'Expand to MRI, then X-ray, as separate validated pipelines',
  ],
  modalities: [
    {
      id: 'ct',
      name: 'CT',
      full: 'Computed Tomography',
      status: 'in-progress',
      note: 'Current scope: registered CT tools for haemorrhage, lung nodule, multi-organ, pancreas/tumour, and whole-body segmentation, wrapped in the governed workflow.',
    },
    {
      id: 'mri',
      name: 'MRI',
      full: 'Magnetic Resonance Imaging',
      status: 'planned',
      note: 'Future expansion. Experimental MRI code exists in the repository, but MRI is not presented as a validated or completed pipeline.',
    },
    {
      id: 'xray',
      name: 'X-ray',
      full: 'Radiography',
      status: 'planned',
      note: 'Future expansion. No X-ray pipeline is claimed today.',
    },
  ],
  modalityNote:
    'Each modality has its own formats, preprocessing, models and evaluation needs, so they are developed as separate pipelines rather than one shared model.',
  stages: [
    { id: 'input', label: 'CT input & preprocessing', note: 'CT-volume preprocessing components under active testing', status: 'implemented' },
    { id: 'orchestrate', label: 'Backend orchestration', note: 'Case state, task graph, tool registry, safety contract', status: 'implemented' },
    { id: 'infer', label: 'CT tool & model inference', note: 'Registered CT tools; runtime integration being improved', status: 'in-progress' },
    { id: 'verify', label: 'Verification & safety', note: 'Evidence objects and safety checks; uncertainty handling in progress', status: 'in-progress' },
    { id: 'results', label: 'Structured report', note: 'Implemented and covered by automated tests; being expanded', status: 'implemented' },
    { id: 'review', label: 'Human review, persistence & audit', note: 'Review lifecycle, PostgreSQL persistence, and audit structures', status: 'in-progress' },
  ],
}

// Older projects were intentionally removed so the portfolio stays focused on current work.
export const projects = []
